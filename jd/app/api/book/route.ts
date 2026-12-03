import {NextResponse} from "next/server";
import {drive} from "@/lib/drive";
import {generateSlots,slotKey} from "@/lib/server";
const c=(v:unknown,n=120)=>String(v||"").replace(/[\r\n]+/g," ").slice(0,n);
export async function POST(req:Request){
  const b=await req.json().catch(()=>null);
  if(!b||!/^https:\/\/drive\.google\.com\/file\/d\/[\w-]+/.test(String(b.proof)))return NextResponse.json({error:"Upload your payment screenshot first."},{status:400});
  if(!generateSlots().some(d=>d.date===b.date&&d.times.includes(b.time)))return NextResponse.json({error:"That slot is not available."},{status:400});
  try{
    const note=`Name: ${c(b.name,80)}\nPhone: ${c(b.phone,20)}\nSlot: ${b.date} ${b.time} IST\nUPI txn ID: ${c(b.utr,40)}\nScreenshot: ${b.proof}\nProject: ${c(b.project,300)}\nBooked at: ${new Date().toISOString()}`;
    const r=await drive("lock",{key:slotKey(b.date,b.time),note});
    if(!r.ok)return NextResponse.json({error:"That slot was just taken. Please pick another."},{status:409});
  }catch(e:any){console.error(e);return NextResponse.json({error:"Booking failed: "+String(e.message).slice(0,200)},{status:500})}
  return NextResponse.json({date:b.date,time:b.time,duration:"30–45 minutes",method:"Online (meeting link shared on WhatsApp after payment check)"});
}
