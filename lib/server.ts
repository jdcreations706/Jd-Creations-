import crypto from "crypto";
// Compatibility helpers: only needed if old Razorpay routes (verify/webhook) are still in the repo.
const secret=()=>process.env.BOOKING_SECRET||"unused";
export const hmac=(k:string,m:string)=>crypto.createHmac("sha256",k).update(m).digest("hex");
export function safeEq(a:string,c:string){const x=Buffer.from(a),y=Buffer.from(c);return x.length===y.length&&crypto.timingSafeEqual(x,y)}
export function signToken(p:object){const d=Buffer.from(JSON.stringify(p)).toString("base64url");return d+"."+hmac(secret(),d)}
export function readToken(t:string){const [d,s]=String(t).split(".");if(!d||!s||!safeEq(s,hmac(secret(),d)))return null;
  const p=JSON.parse(Buffer.from(d,"base64url").toString());return p.exp>Date.now()?p:null}
export function generateSlots(){
  const times=(process.env.SLOT_TIMES||"11:00,12:00,15:00,16:00,17:00").split(",");const days:{date:string;times:string[]}[]=[];
  for(let i=1;days.length<10&&i<30;i++){const d=new Date(Date.now()+i*864e5);if(d.getDay()===0)continue;days.push({date:d.toISOString().slice(0,10),times})}
  return days}
export const slotKey=(date:string,time:string)=>`slots/${date}_${time.replace(":","")}.json`;
