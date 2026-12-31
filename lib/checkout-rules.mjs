// Shared, deterministic checkout rules. Prices and stock are calculated server-side.
import { createHash } from 'node:crypto';
export const MAX_PROOF_BYTES = 4 * 1024 * 1024;
export const ORDER_KEY = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export const PAYMENT_PENDING = ['awaiting_payment', 'payment_rejected'];
export const isPaymentPending = status => PAYMENT_PENDING.includes(status);
export const isItemsPaid = status => ['paid', 'shipped'].includes(status);
export const checkoutToken = (sessionId, key) => createHash('sha256').update('coscolin-checkout-v1\0'+sessionId+'\0'+key).digest('base64url');
export function dueAmount(order) {
 if (order.status === 'cancelled') return 0;
 return (isItemsPaid(order.status) ? 0 : order.subtotalSen) + (order.deliveryPaid ? 0 : (order.deliveryFeeSen ?? 0));
}
export function validateOrderDetails(body) {
 if (!body || typeof body !== 'object' || Array.isArray(body)) return {error:'Please send valid order details.'};
 const text = (v,max) => typeof v === 'string' ? v.trim().slice(0,max+1) : '';
 const name=text(body.name,120), email=text(body.email,254), phone=text(body.phone,30), address=text(body.address,1000), notes=text(body.notes,2000);
 if (!name || name.length>120) return {error:'Please enter your name.'};
 if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254) return {error:'Please enter a valid email address.'};
 if (!/^\+?[\d\s()-]{6,25}$/.test(phone)||phone.replace(/\D/g,'').length<7||phone.replace(/\D/g,'').length>15) return {error:'Please enter a valid WhatsApp number.'};
 if (address.length<5||address.length>1000) return {error:'Please enter your delivery address.'};
 if (notes.length>2000) return {error:'Your notes are too long.'};
 if (!['malaysia','overseas'].includes(body.deliveryMethod)) return {error:'Please choose a delivery option.'};
 if (body.agree!==true) return {error:'Please accept the payment and delivery terms.'};
 return {value:{name,email,phone,address,notes,deliveryMethod:body.deliveryMethod,language:['en','es','zh-Hant'].includes(body.language)?body.language:'en'}};
}
export function parseDeliveryFee(value) {
 if ((typeof value!=='number'&&typeof value!=='string')||String(value).trim()==='') return null;
 const str=String(value).trim();
 if (!/^\d{1,4}(?:\.\d{1,2})?$/.test(str)) return null;
 const num=Number(str);
 return num<=5000?Math.round(num*100):null;
}
export function proofAllowed(order,now=Date.now()) {
 if (order.status==='proof_uploaded') return true;
 if (isPaymentPending(order.status)) return new Date(order.expiresAt).getTime()>now;
 return order.status==='paid' && (order.deliveryFeeSen??0)>0 && !order.deliveryPaid;
}
export function proofContentType(bytes, claimed) {
 const b=Buffer.from(bytes); if(b.length===0||b.length>MAX_PROOF_BYTES)return null;
 const starts=(seq,offset=0)=>b.length>=offset+seq.length&&Buffer.from(seq).equals(b.subarray(offset,offset+seq.length));
 const ascii=(s,offset=0)=>starts(Buffer.from(s),offset);
 let actual=null;
 if(starts([0xff,0xd8,0xff]))actual='image/jpeg';
 else if(starts([137,80,78,71,13,10,26,10]))actual='image/png';
 else if(ascii('RIFF')&&ascii('WEBP',8))actual='image/webp';
 else if(ascii('%PDF-'))actual='application/pdf';
 else if(ascii('ftyp',4)&&['heic','heix','hevc','hevx','mif1','msf1'].includes(b.toString('ascii',8,12)))actual=claimed==='image/heif'?'image/heif':'image/heic';
 return actual===claimed?actual:null;
}
// Action guard shared by the server and unit tests; must be evaluated against locked order state.
export function actionError(order,action,body={}) {
 switch(action) {
 case 'mark_paid': return ['awaiting_payment','payment_rejected','proof_uploaded','cancelled'].includes(order.status)?null:'This order is already paid.';
 case 'reject_proof': return order.status==='proof_uploaded'?null:'Only a submitted payment proof can be rejected.';
 case 'set_delivery_fee': return ['cancelled','shipped'].includes(order.status)?'Delivery fee cannot be changed for a closed order.':parseDeliveryFee(body.fee)===null?'Enter a delivery fee between RM 0 and RM 5000 (maximum two decimals).':order.deliveryPaid&&order.deliveryFeeSen!==parseDeliveryFee(body.fee)?'The delivery fee is already paid. Contact the customer before making a correction.':null;
 case 'mark_delivery_paid': return order.status!=='paid'?'Verify the item payment first.':order.deliveryFeeSen===null?'Set the delivery fee first.':null;
 case 'mark_shipped': return !['paid','shipped'].includes(order.status)?'Mark the order as paid before shipping it.':order.deliveryFeeSen===null||!order.deliveryPaid?'Confirm the delivery fee and its payment before shipping.':order.status==='paid'&&body.ready!==true?'Confirm all items (including pre-orders) are ready to dispatch.':null;
 case 'cancel': return ['awaiting_payment','payment_rejected','proof_uploaded'].includes(order.status)?null:'Paid orders must be refunded before cancellation; contact the customer.';
 case 'note': return null;
 default: return 'Unknown action.';
 }
}
export function validateStock(updates,validIds) {
 if (!updates||typeof updates!=='object'||Array.isArray(updates))return {error:'Send stock numbers.'};
 const rows=[];
 for(const [productId,value] of Object.entries(updates)){
  if(!validIds.has(productId))return {error:'Unknown product.'};
  if(typeof value!=='number'||!Number.isInteger(value)||value<0||value>100000)return {error:'Stock must be a whole number of 0 or more.'};
  rows.push({productId,stock:value});
 }
 return {rows:rows.sort((a,b)=>a.productId.localeCompare(b.productId))};
}
