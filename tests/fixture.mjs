// Isolated test double, never imported by production. No network or credentials.
export const cartItems={name:'cartItems'}, orders={name:'orders'}, orderItems={name:'orderItems'}, paymentProofs={name:'paymentProofs'}, productStock={name:'productStock'};
for(const [t,keys] of [[cartItems,['sessionId','productId','quantity']],[orders,['id','accessToken','status','expiresAt','createdAt']],[orderItems,['orderId','productId']],[paymentProofs,['id','orderId','contentType','createdAt']],[productStock,['productId','stock']]])for(const k of keys)t[k]={key:k};
export const data={cartItems:[],orders:[],orderItems:[],paymentProofs:[],productStock:[]};
export const eq=(c,v)=>r=>r[c.key]===v;
export const and=(...ps)=>r=>ps.every(p=>p(r));
export const inArray=(c,v)=>r=>v.includes(r[c.key]);
export const desc=c=>({key:c.key,desc:true});
export function sql(strings,...values){
 const text=strings.join('?');
 if(text.includes('count(*)'))return {count:true};
 if(text.includes('pg_advisory'))return {lock:true};
 if(text.includes(' - ')||text.includes(' + '))return {math:text.includes(' - ')?-1:1,column:values[0],value:values[1]};
 if(text.includes('and')&&text.includes(' in ('))return r=>r.id===values[1]&&values[3].some(v=>r.status===v.value)&&(!values[4]?.expiry||r.expiresAt<Date.now());
 if(text.includes('in (')&&text.includes('now()'))return r=>['awaiting_payment','payment_rejected'].includes(r.status)&&r.expiresAt<Date.now();
 if(text.includes('expiresAt')||text==='and ? < now()')return {expiry:true};
 if(text==='?')return {value:values[0]};
 if(text==='')return {};
 if(text===', ')return {};
 throw Error('Unhandled SQL fixture: '+text);
}
sql.join=(v)=>v;
let seq=0, proofSeq=0;
const defaults=(table,v)=>({...(table===orders?{id:++seq,createdAt:new Date(),status:'awaiting_payment',deliveryFeeSen:null,deliveryPaid:false,trackingInfo:'',adminNote:'',paidAt:null,shippedAt:null,cancelledAt:null}:table===paymentProofs?{id:++proofSeq,createdAt:new Date()}:{}),...v});
const project=(row,cols)=>cols?Object.fromEntries(Object.entries(cols).map(([name,col])=>[name,row[col.key]])):row;
const match=(row,v,keys)=>keys.every(k=>row[k.key]===v[k.key]);
function query(type,cols,table){
 let where,limit=Infinity,sort,values,set,conflict,ret,done=false,result;
 const chain={
 from(t){table=t;return chain},where(p){where=p;return chain},limit(n){limit=n;return chain},orderBy(c){sort=c;return chain},for(){return chain},values(v){values=Array.isArray(v)?v:[v];return chain},set(v){set=v;return chain},onConflictDoUpdate(v){conflict=v;return chain},returning(v){ret=v||true;return chain},
 then(resolve,reject){try{if(!done){done=true;let rows=data[table.name], selected=rows.filter(where||(()=>true));if(sort)selected.sort((a,b)=>(a[sort.key]>b[sort.key]?1:a[sort.key]<b[sort.key]?-1:0)*(sort.desc?-1:1));selected=selected.slice(0,limit);
 const apply=(row,v)=>{for(const [k,x]of Object.entries(v)){row[k]=x?.math?row[x.column.key]+x.math*x.value:x;}return row;};
 if(type==='select'){result=cols&&Object.values(cols).some(c=>c.count)?[{count:selected.length}]:selected.map(r=>project(r,cols));}
 if(type==='insert'){result=[];for(const v of values){const keys=conflict?(Array.isArray(conflict.target)?conflict.target:[conflict.target]):[];const existing=conflict&&rows.find(r=>match(r,v,keys));const row=existing?apply(existing,conflict.set):defaults(table,v);if(!existing)rows.push(row);result.push(project(row,ret===true?null:ret));}}
 if(type==='update'){result=selected.map(r=>project(apply(r,set),ret===true?null:ret));}
 if(type==='delete'){data[table.name]=rows.filter(r=>!selected.includes(r));result=[];}
 }resolve(result);}catch(e){reject(e)}}
 };return chain;
}
let queue=Promise.resolve();
export const db={select:c=>query('select',c),insert:t=>query('insert',null,t),update:t=>query('update',null,t),delete:t=>query('delete',null,t),execute:async()=>[],transaction(fn){const run=queue.then(()=>fn(db));queue=run.catch(()=>{});return run}};
let actor=null;export const setActor=x=>actor=x;export const getUser=async()=>actor;
const blobs=new Map();export const getStore=()=>({set:async(k,v)=>blobs.set(k,v),get:async k=>blobs.get(k)});
