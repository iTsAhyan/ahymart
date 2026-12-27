// /api/partner — Partner Program: customer account -> apply -> admin
// approve -> share ?ref=CODE -> commission (profit-based ৳20-50/product)
// pending -> delivered = confirmed; cancel/return = cancelled.
// Withdraw min ৳200 bKash/Nagad/Rocket, admin approves/pays.
import { db, ensureTables } from "./_db.js";
const J=(o,s=200)=>Response.json(o,{status:s,headers:{"Cache-Control":"no-store"}});
const str=(v,n)=>String(v==null?"":v).trim().slice(0,n);
const digits=v=>String(v||"").replace(/\D/g,"").replace(/^880/,"0");

// Commission rate table (৳ per item, from product profit). Hero rates fixed;
// others by price band. Admin-editable later via code change.
export const RATE_BY_ID={14:50,13:50,11:40,23:50,15:30};
export function commissionFor(item){
  const id=parseInt(item&&item.id,10), price=Number(item&&item.price)||0;
  const name=String((item&&item.name)||"").toLowerCase();
  if(RATE_BY_ID[id])return RATE_BY_ID[id];
  if(/heater|dryer|hollyland/.test(name))return 50;
  if(/earbud/.test(name))return 40;
  if(/panda/.test(name))return 30;
  if(price>=1700)return 40;
  if(price>=1200)return 35;
  if(price>=900)return 30;
  return 20;
}

let ensured=false;
export async function ensurePartnerTables(env){
  if(ensured)return;
  await ensureTables(env,[
    `CREATE TABLE IF NOT EXISTS partners (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT, name TEXT, email TEXT, phone TEXT, ref_code TEXT UNIQUE, status TEXT DEFAULT 'pending', why TEXT, where_share TEXT, profile_link TEXT, pay_method TEXT, pay_number TEXT, whatsapp TEXT, policy_accepted INTEGER DEFAULT 0, created_at TEXT, updated_at TEXT)`,
  ]);
  // Existing DBs: add new columns (ignore "already exists").
  for(const sql of [`ALTER TABLE partners ADD COLUMN whatsapp TEXT`,
    `ALTER TABLE partners ADD COLUMN policy_accepted INTEGER DEFAULT 0`])
    await ensureTables(env,[sql]).catch(()=>{});
  await ensureTables(env,[
    `CREATE TABLE IF NOT EXISTS commissions (id INTEGER PRIMARY KEY AUTOINCREMENT, partner_id INTEGER, ref_code TEXT, order_number TEXT, product_name TEXT, qty INTEGER DEFAULT 1, amount INTEGER, status TEXT DEFAULT 'pending', created_at TEXT, updated_at TEXT)`,
    `CREATE TABLE IF NOT EXISTS withdraws (id INTEGER PRIMARY KEY AUTOINCREMENT, partner_id INTEGER, amount INTEGER, pay_method TEXT, pay_number TEXT, status TEXT DEFAULT 'pending', created_at TEXT, updated_at TEXT)`,
    `CREATE TABLE IF NOT EXISTS seller_interest (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, phone TEXT, what_sell TEXT, shop_name TEXT, district TEXT, status TEXT DEFAULT 'new', created_at TEXT)`,
  ]);
  ensured=true;
}

async function sessionUser(env,request){
  const t=(request.headers.get("authorization")||"").replace(/^Bearer\s+/i,"").trim();
  if(!t)return null;
  const s=await db(env,"/ahymart_sessions?token=eq."+encodeURIComponent(t)+"&limit=1").catch(()=>[]);
  if(!s||!s[0]||new Date(s[0].expires_at)<new Date())return null;
  const u=await db(env,"/ahymart_users?id=eq."+encodeURIComponent(s[0].user_id)+"&limit=1").catch(()=>[]);
  return (u&&u[0])||null;
}
async function partnerOf(env,userId){
  const r=await db(env,"/partners?user_id=eq."+encodeURIComponent(userId)+"&limit=1").catch(()=>[]);
  return (r&&r[0])||null;
}
export async function partnerSummary(env,partner){
  if(!partner)return null;
  const [comms,draws]=await Promise.all([
    db(env,"/commissions?partner_id=eq."+partner.id+"&order=created_at.desc&limit=200").catch(()=>[]),
    db(env,"/withdraws?partner_id=eq."+partner.id+"&order=created_at.desc&limit=100").catch(()=>[]),
  ]);
  const sum=(rows,st)=>rows.filter(r=>st.includes(r.status)).reduce((a,r)=>a+(Number(r.amount)||0),0);
  const earnings=sum(comms,["confirmed"]);
  const pendingEarning=sum(comms,["pending"]);
  const pendingWithdraw=sum(draws,["pending","approved"]);
  const paidWithdraw=sum(draws,["paid"]);
  return {partner,earnings,pending_earning:pendingEarning,pending_withdraw:pendingWithdraw,
    paid_withdraw:paidWithdraw,balance:earnings-pendingWithdraw-paidWithdraw,
    earning_history:comms,withdraw_history:draws};
}

// Called from log-order after order stored. Never throws into checkout.
export async function createCommissionForOrder(env,body){
  try{
    const ref=str(body.ref_code,20).toUpperCase();
    if(!ref||body.type==="chat")return;
    await ensurePartnerTables(env);
    const rows=await db(env,"/partners?ref_code=eq."+encodeURIComponent(ref)+"&status=eq.approved&limit=1").catch(()=>[]);
    const partner=rows&&rows[0];if(!partner)return;
    // Self-purchase: same account or same phone -> no commission.
    if(body.user_id&&String(body.user_id)===String(partner.user_id))return;
    const buyerPhone=digits(body.shipping_phone);
    const own=[partner.phone,partner.pay_number].map(digits).filter(Boolean);
    if(buyerPhone&&own.includes(buyerPhone))return;
    if(body.user_email&&partner.email&&String(body.user_email).toLowerCase()===String(partner.email).toLowerCase())return;
    const items=Array.isArray(body.items)?body.items:[];
    for(const it of items){
      const qty=Math.max(1,parseInt(it.qty,10)||1);
      await db(env,"/commissions",{method:"POST",body:JSON.stringify({
        partner_id:partner.id,ref_code:ref,order_number:str(body.order_number,60),
        product_name:str(it.name,160),qty,amount:commissionFor(it)*qty,status:"pending"})});
    }
  }catch(e){/* commission must never break an order */}
}

// Called when admin/customer changes order status.
export async function syncCommissionForOrder(env,orderNumber,orderStatus){
  try{
    if(!orderNumber)return;
    await ensurePartnerTables(env);
    let next=null;
    if(orderStatus==="delivered")next="confirmed";
    else if(["cancelled","returned","refunded"].includes(orderStatus))next="cancelled";
    if(!next)return;
    const rows=await db(env,"/commissions?order_number=eq."+encodeURIComponent(orderNumber)+"&limit=50").catch(()=>[]);
    for(const c of rows||[]){
      if(c.status===next)continue;
      if(next==="cancelled"&&c.status==="confirmed"&&orderStatus!=="returned"&&orderStatus!=="refunded")continue;
      await db(env,"/commissions?id=eq."+c.id,{method:"PATCH",
        body:JSON.stringify({status:next,updated_at:new Date().toISOString()})}).catch(()=>{});
    }
  }catch(e){}
}

export async function onRequest({request,env}){
  const url=new URL(request.url),action=url.searchParams.get("action")||"me";
  try{
    await ensurePartnerTables(env);
    const u=await sessionUser(env,request);
    if(request.method==="GET"&&action==="me"){
      if(!u)return J({success:true,logged_in:false,partner:null});
      const partner=await partnerOf(env,u.id);
      return J({success:true,logged_in:true,user:{id:u.id,name:u.name,email:u.email,whatsapp:u.whatsapp,phone:u.phone},
        ...(partner?await partnerSummary(env,partner):{partner:null})});
    }
    if(request.method!=="POST")return J({success:false},405);
    const b=await request.json().catch(()=>({}));
    if(action==="seller-interest"){
      const name=str(b.name,80),phone=digits(b.phone),what=str(b.what_sell,500);
      if(!name)return J({success:false,message:"আপনার নাম দিন"},400);
      if(!/^01[3-9]\d{8}$/.test(phone))return J({success:false,message:"সঠিক মোবাইল নম্বর দিন"},400);
      if(!what)return J({success:false,message:"কি বিক্রি করতে চান লিখুন"},400);
      const dup=await db(env,"/seller_interest?phone=eq."+encodeURIComponent(phone)+"&limit=1").catch(()=>[]);
      if(dup&&dup[0])return J({success:true,message:"আপনার আগ্রহ আগেই পেয়েছি! Seller Program চালু হলেই জানানো হবে।"});
      await db(env,"/seller_interest",{method:"POST",body:JSON.stringify({
        name,phone,what_sell:what,shop_name:str(b.shop_name,120),district:str(b.district,60),status:"new"})});
      return J({success:true,message:"ধন্যবাদ! Seller Program চালু হলেই সবার আগে আপনাকে জানানো হবে।"});
    }
    if(!u)return J({success:false,message:"আগে customer account দিয়ে লগইন করুন"},401);
    if(action==="apply"){
      const payMethod=["bkash","nagad"].includes(b.pay_method)?b.pay_method:"bkash";
      const payNumber=digits(b.pay_number);
      if(!/^01[3-9]\d{8}$/.test(payNumber))return J({success:false,message:"সঠিক bKash/Nagad নম্বর দিন"},400);
      if(b.policy_accepted!==true)return J({success:false,message:"Partner Program Policy-তে টিক দিন"},400);
      const email=str(b.email,120)||u.email||"";
      if(email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return J({success:false,message:"সঠিক email দিন"},400);
      const whatsapp=b.whatsapp?digits(b.whatsapp):(u.whatsapp||"");
      if(whatsapp&&!/^01[3-9]\d{8}$/.test(whatsapp))return J({success:false,message:"সঠিক WhatsApp নম্বর দিন"},400);
      const existing=await partnerOf(env,u.id);
      const row={user_id:u.id,name:u.name||"",email,phone:u.phone||u.whatsapp||"",
        status:"pending",pay_method:payMethod,pay_number:payNumber,
        whatsapp,policy_accepted:1,updated_at:new Date().toISOString()};
      if(existing&&existing.status==="approved")return J({success:false,message:"আপনি ইতিমধ্যে approved Partner"},409);
      if(existing)await db(env,"/partners?id=eq."+existing.id,{method:"PATCH",body:JSON.stringify(row)});
      else await db(env,"/partners",{method:"POST",body:JSON.stringify(row)});
      return J({success:true,message:"আবেদন পেয়েছি! Admin approve করলে Partner হয়ে যাবেন।"});
    }
    if(action==="withdraw"){
      const partner=await partnerOf(env,u.id);
      if(!partner||partner.status!=="approved")return J({success:false,message:"শুধু approved Partner withdraw করতে পারবেন"},403);
      const amount=parseInt(b.amount,10);
      const s=await partnerSummary(env,partner);
      if(!Number.isInteger(amount)||amount<200)return J({success:false,message:"সর্বনিম্ন withdraw ৳200"},400);
      if(amount>s.balance)return J({success:false,message:"Balance যথেষ্ট নয় (তোলার মতো ৳"+s.balance+")"},400);
      const payMethod=["bkash","nagad","rocket"].includes(b.pay_method)?b.pay_method:partner.pay_method||"bkash";
      const payNumber=digits(b.pay_number||partner.pay_number);
      if(!/^01[3-9]\d{8}$/.test(payNumber))return J({success:false,message:"সঠিক payment নম্বর দিন"},400);
      await db(env,"/withdraws",{method:"POST",body:JSON.stringify({
        partner_id:partner.id,amount,pay_method:payMethod,pay_number:payNumber,status:"pending"})});
      return J({success:true,message:"Withdraw request পেয়েছি! Admin approve করে টাকা পাঠাবেন।"});
    }
    return J({success:false,message:"unknown action"},400);
  }catch(e){return J({success:false,message:e.message},500)}
}
