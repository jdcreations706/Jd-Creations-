import {NextResponse} from "next/server";
import {put} from "@vercel/blob";
export async function POST(req:Request){
  const f=(await req.formData().catch(()=>null))?.get("file");
  if(!(f instanceof File)||!/^image\/(png|jpe?g|webp)$/.test(f.type)||f.size>5e6)return NextResponse.json({error:"Upload a PNG/JPG/WebP screenshot under 5 MB."},{status:400});
  if(!process.env.BLOB_READ_WRITE_TOKEN)return NextResponse.json({error:"Screenshot storage isn’t connected yet."},{status:503});
  const b=await put(`proofs/${Date.now()}.${f.type.split("/")[1].replace("jpeg","jpg")}`,f,{access:"public",addRandomSuffix:true});
  return NextResponse.json({url:b.url});
}
