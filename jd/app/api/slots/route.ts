import {NextResponse} from "next/server";
import {drive} from "@/lib/drive";
import {generateSlots,slotKey} from "@/lib/server";
export const dynamic="force-dynamic";
export async function GET(){
  let taken=new Set<string>();
  try{taken=new Set<string>((await drive("slots")).keys)}catch(e){console.error(e)}
  return NextResponse.json({days:generateSlots().map(d=>({date:d.date,times:d.times.filter(t=>!taken.has(slotKey(d.date,t)))})).filter(d=>d.times.length)});
}
