import {NextResponse} from "next/server";
import {list} from "@vercel/blob";
import {generateSlots,slotKey} from "@/lib/server";
export const dynamic="force-dynamic";
export async function GET(){
  let taken=new Set<string>();
  try{taken=new Set((await list({prefix:"slots/"})).blobs.map(b=>b.pathname))}catch{}
  return NextResponse.json({days:generateSlots().map(d=>({date:d.date,times:d.times.filter(t=>!taken.has(slotKey(d.date,t)))})).filter(d=>d.times.length)});
}
