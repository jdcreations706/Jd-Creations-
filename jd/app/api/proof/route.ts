import {NextResponse} from "next/server";
import {drive} from "@/lib/drive";
export async function POST(req:Request){
  const f=(await req.formData().catch(()=>null))?.get("file");
  if(!(f instanceof File)||!/^image\/(png|jpe?g|webp)$/.test(f.type)||f.size>4e6)return NextResponse.json({error:"Upload a PNG/JPG/WebP screenshot under 4 MB."},{status:400});
  try{
    const data=Buffer.from(await f.arrayBuffer()).toString("base64");
    const r=await drive("upload",{name:`payment_${Date.now()}.${f.type.split("/")[1].replace("jpeg","jpg")}`,mime:f.type,data});
    return NextResponse.json({url:r.url});
  }catch(e:any){console.error("drive upload failed",e);return NextResponse.json({error:"Upload failed: "+String(e.message).slice(0,200)},{status:500})}
}
