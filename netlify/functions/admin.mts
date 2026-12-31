import type { Context } from '@netlify/functions';
import { getUser } from '@netlify/identity';
import { getStore } from '@netlify/blobs';
import { and, desc, eq, inArray, sql } from 'drizzle-orm';
import { db } from '../../db/index.js';
import { orderItems, orders, paymentProofs, productStock } from '../../db/schema.js';
import { products } from '../../public/catalog.mjs';
import { cancelOrder, describeOrder, loadOrder, sameOrigin, stockMap } from '../../lib/shop.js';

import { actionError, parseDeliveryFee, validateStock } from '../../lib/checkout-rules.mjs';
import { shop } from '../../public/shop-config.mjs';

const headers = { 'Cache-Control': 'no-store' };
const fail = (error: string, status = 400) => Response.json({ error }, { status, headers });
const STATUSES = ['awaiting_payment', 'payment_rejected', 'proof_uploaded', 'paid', 'shipped', 'cancelled'];

async function listOrders(url: URL) {
 const status = url.searchParams.get('status');
 const where = status === 'open' ? inArray(orders.status, ['awaiting_payment', 'payment_rejected', 'proof_uploaded', 'paid'])
  : STATUSES.includes(status ?? '') ? eq(orders.status, status!) : undefined;
 const rows = await db.select({ id: orders.id }).from(orders).where(where).orderBy(desc(orders.createdAt)).limit(200);
 const list = [];
 for (const { id } of rows) { const found = await loadOrder(eq(orders.id, id)); if (found) list.push(describeOrder(found, true)); }
 return Response.json({ orders: list }, { headers });
}

async function updateOrder(id: number, body: Record<string, unknown>) {
 const action = body.action;
 // Cancellation has its own atomic conditional update and stock restoration transaction.
 if (action === 'cancel') {
  if (body.confirmUnpaid !== true) return fail('Confirm that no money was received before cancelling.');
  if (!(await cancelOrder(id, ['awaiting_payment','payment_rejected','proof_uploaded']))) return fail('This order cannot be cancelled. Paid orders require a refund.',409);
 } else {
  const outcome = await db.transaction(async tx => {
   const [order] = await tx.select().from(orders).where(eq(orders.id, id)).for('update');
   if (!order) return {error:'Order not found.', status:404};
   const error = actionError(order,action,body);
   if (error) return {error,status:409};
   if (action === 'mark_paid') {
    if (body.confirmPayment !== true) return {error:'Confirm that the payment was found in your bank or wallet.',status:400};
    if (order.status === 'cancelled') {
     const items = await tx.select().from(orderItems).where(eq(orderItems.orderId,id)).orderBy(orderItems.productId);
     const locked = await tx.select().from(productStock).where(inArray(productStock.productId,items.map(i=>i.productId))).orderBy(productStock.productId).for('update');
     for(const item of items){
      const ready = Math.min(item.quantity,Math.max(0,locked.find(r=>r.productId===item.productId)?.stock??0));
      if(ready) await tx.update(productStock).set({stock:sql`${productStock.stock} - ${ready}`,updatedAt:new Date()}).where(eq(productStock.productId,item.productId));
      await tx.update(orderItems).set({readyQuantity:ready}).where(and(eq(orderItems.orderId,id),eq(orderItems.productId,item.productId)));
     }
    }
    await tx.update(orders).set({status:'paid',paidAt:new Date(),cancelledAt:null}).where(eq(orders.id,id));
   } else if(action === 'reject_proof'){
    await tx.update(orders).set({status:'payment_rejected',expiresAt:new Date(Date.now()+shop.paymentWindowHours*3600_000)}).where(eq(orders.id,id));
   } else if(action === 'set_delivery_fee'){
    const feeSen = parseDeliveryFee(body.fee)!;
    await tx.update(orders).set({deliveryFeeSen:feeSen,deliveryPaid:feeSen===0||(order.deliveryPaid&&order.deliveryFeeSen===feeSen)}).where(eq(orders.id,id));
   } else if(action === 'mark_delivery_paid'){
    if(body.confirmPayment!==true)return {error:'Confirm the delivery payment in your bank or wallet.',status:400};
    await tx.update(orders).set({deliveryPaid:true}).where(eq(orders.id,id));
   } else if(action === 'mark_shipped'){
    const tracking=typeof body.tracking==='string'?body.tracking.trim().slice(0,300):'';
    if(!tracking)return {error:'Enter courier or tracking details.',status:400};
    await tx.update(orders).set({status:'shipped',shippedAt:order.shippedAt??new Date(),trackingInfo:tracking}).where(eq(orders.id,id));
   } else if(action === 'note'){
    const note=typeof body.note==='string'?body.note.slice(0,2000):'';
    await tx.update(orders).set({adminNote:note}).where(eq(orders.id,id));
   }
   return {ok:true};
  });
  if(outcome.error) return fail(outcome.error,outcome.status);
 }
 const found = await loadOrder(eq(orders.id, id));
 return Response.json(describeOrder(found!, true), { headers });
}

async function getProof(id: number) {
 const [proof] = await db.select().from(paymentProofs).where(eq(paymentProofs.id, id)).limit(1);
 if (!proof) return fail('File not found.', 404);
 const data = await getStore({ name: 'payment-proofs', consistency: 'strong' }).get(proof.blobKey, { type: 'arrayBuffer' });
 if (!data) return fail('File not found.', 404);
 return new Response(data, { headers: { ...headers, 'Content-Type': proof.contentType, 'Content-Disposition': 'inline', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox" } });
}

async function stock(req: Request) {
 if (req.method === 'POST') {
  const body = await req.json().catch(() => null);
  const validation=validateStock(body?.stock,new Set(products.map(p=>p.id)));
  if(validation.error||!validation.rows)return fail(validation.error||'Invalid stock.');
  await db.transaction(async tx=>{
   for(const row of validation.rows)await tx.insert(productStock).values(row).onConflictDoUpdate({target:productStock.productId,set:{stock:row.stock,updatedAt:new Date()}});
  });
 }
 const map = await stockMap();
 return Response.json({ stock: products.map(p => ({ id: p.id, name: p.legacyHidden ? p.name+' (legacy — merged into '+p.mergedInto+')' : p.name, image: p.image, price: p.price, stock: map.get(p.id) ?? 0 })) }, { headers });
}

export default async (req: Request, context: Context) => {
 if (!['GET','POST'].includes(req.method)) return fail('Method not allowed.',405);
 if (req.method !== 'GET' && !sameOrigin(req)) return fail('Forbidden', 403);
 const user = await getUser();
 if (!user) return fail('Please log in.', 401);
 if (!user.roles?.includes('admin')) return fail('This account does not have admin access.', 403);
 const url = new URL(req.url);
 try {
  if (url.pathname === '/api/admin/me' && req.method === 'GET') return Response.json({ email: user.email }, { headers });
  if (url.pathname === '/api/admin/stock') return await stock(req);
  if (url.pathname === '/api/admin/orders' && req.method === 'GET') return await listOrders(url);
  const id = Number(context.params?.id);
  if (url.pathname.startsWith('/api/admin/orders/') && req.method === 'POST' && Number.isSafeInteger(id) && id > 0) {
   const body = await req.json().catch(() => null);
   if (!body || typeof body !== 'object') return fail('Send a valid action.');
   return await updateOrder(id, body);
  }
  if (url.pathname.startsWith('/api/admin/proofs/') && req.method === 'GET' && Number.isSafeInteger(id) && id > 0) return await getProof(id);
  return fail('Not found.', 404);
 } catch (error) {
  console.error('Admin request failed', error);
  return fail('Something went wrong. Please try again.', 503);
 }
};

export const config = { path: ['/api/admin/me', '/api/admin/stock', '/api/admin/orders', '/api/admin/orders/:id', '/api/admin/proofs/:id'] };
