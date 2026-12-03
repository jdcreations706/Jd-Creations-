import {NextResponse} from "next/server";
import {put} from "@vercel/blob";
export async function POST(req:Request){
  const f=(await req.formData().catch(()=>null))?.get("file");
  if(!(f instanceof File)||!/^image\/(png|jpe?g|webp)$/.test(f.type)||f.size>5e6)return NextResponse.json({error:"Upload a PNG/JPG/WebP screenshot under 5 MB."},{status:400});
  const b=await put(`proofs/${Date.now()}.${f.type.split("/")[1].replace("jpeg","jpg")}`,f,{access:"private",addRandomSuffix:true}).catch((e:any)=>{console.error("blob put failed",e);return e as Error});
  if(b instanceof Error)return NextResponse.json({error:"Upload failed: "+String(b.message).slice(0,200)},{status:500});
  return NextResponse.json({url:b.pathname});
}
