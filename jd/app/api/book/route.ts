import {NextResponse} from "next/server";
import {put} from "@vercel/blob";
import {generateSlots,slotKey} from "@/lib/server";
export async function POST(req:Request){
  const b=await req.json().catch(()=>null);
  if(!b||!/^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/proofs\//.test(String(b.proof)))return NextResponse.json({error:"Upload your payment screenshot first."},{status:400});
  if(!generateSlots().some(d=>d.date===b.date&&d.times.includes(b.time)))return NextResponse.json({error:"That slot is not available."},{status:400});
  try{await put(slotKey(b.date,b.time),JSON.stringify({at:Date.now()}),{access:"public",addRandomSuffix:false,allowOverwrite:false,contentType:"application/json"})}
  catch{return NextResponse.json({error:"That slot was just taken. Please pick another."},{status:409})}
  // INTEGRATION POINT: also notify yourself (email/WhatsApp API) or create a Google Calendar/Meet event here.
  return NextResponse.json({date:b.date,time:b.time,duration:"30–45 minutes",method:"Online (meeting link shared on WhatsApp after payment check)"});
}
