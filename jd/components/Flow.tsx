"use client";
import {useEffect,useState} from "react";
import {QRCodeSVG} from "qrcode.react";
import {BRAND,UPI_ID,types,stages,needs,includes} from "@/lib/content";
import {track} from "@/lib/analytics";
import {ScopeNotice} from "./Sections";
const labels=["Project","Requirements","Consultation","Booking"],grp=[0,0,1,1,2,2,3,3];
type Day={date:string;times:string[]};
const J={"Content-Type":"application/json"};
function Opt({on,t,f}:{on:boolean;t:string;f:()=>void}){return <button type="button" aria-pressed={on} onClick={f} className="opt">{t}</button>}
export default function Flow(){
  const [s,setS]=useState(0),[type,setType]=useState(""),[stage,setStage]=useState(""),[nd,setNd]=useState<string[]>([]);
  const [d,setD]=useState({name:"",phone:"",email:"",area:"",location:"",notes:""}),[files,setFiles]=useState<string[]>([]);
  const [days,setDays]=useState<Day[]>([]),[day,setDay]=useState(""),[time,setTime]=useState(""),[proof,setProof]=useState(""),[utr,setUtr]=useState(""),[copied,setCopied]=useState(false);
  const [busy,setBusy]=useState(false),[err,setErr]=useState(""),[done,setDone]=useState<any>(null);
  useEffect(()=>{track("landing_visit");const f=()=>track("cta_clicked"),els=document.querySelectorAll("[data-cta]");els.forEach(e=>e.addEventListener("click",f));return()=>els.forEach(e=>e.removeEventListener("click",f))},[]);
  const go=(n:number)=>{setErr("");setS(n);if(n===1)track("questionnaire_started");if(n===4)track("questionnaire_completed");document.getElementById("start")?.scrollIntoView({behavior:"smooth"})};
  const set=(k:string)=>(e:any)=>setD({...d,[k]:e.target.value});
  const valid=d.name.trim().length>1&&d.phone.replace(/\D/g,"").length>=10;
  const upi=`upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent("JD Creations")}&am=${BRAND.price}&cu=INR&tn=${encodeURIComponent("Online Design Consultation")}`;
  async function upload(f?:File){
    if(!f)return;setErr("");setBusy(true);const fd=new FormData();fd.append("file",f);
    const r=await fetch("/api/proof",{method:"POST",body:fd}),j=await r.json();setBusy(false);
    if(!r.ok){setErr(j.error);return}setProof(j.url);track("payment_proof_uploaded");
  }
  async function toSlots(){setBusy(true);setDays((await (await fetch("/api/slots")).json()).days);setBusy(false);go(6)}
  async function book(){
    setBusy(true);setErr("");const r=await fetch("/api/book",{method:"POST",headers:J,body:JSON.stringify({proof,date:day,time,name:d.name,phone:d.phone,utr,project:`${type} / ${stage} / ${nd.join(", ")} / ${d.location} / ${d.area}`})}),j=await r.json();setBusy(false);
    if(!r.ok){setErr(j.error);if(r.status===409)setDays((await (await fetch("/api/slots")).json()).days);return}track("booking_completed");setDone(j);go(7);
  }
  const when=done?`${new Date(done.date).toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})}, ${done.time} IST`:"";
  const ics=done?"data:text/calendar;charset=utf8,"+encodeURIComponent(`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nDTSTART;TZID=Asia/Kolkata:${done.date.replace(/-/g,"")}T${done.time.replace(":","")}00\r\nDURATION:PT45M\r\nSUMMARY:JD Creations Online Design Consultation\r\nEND:VEVENT\r\nEND:VCALENDAR`):"";
  const wa=`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||""}?text=${encodeURIComponent(done?`Hi JD Creations, I've paid ₹${BRAND.price} via UPI for the Online Design Consultation.\nName: ${d.name}\nPhone: ${d.phone}\nSlot: ${when}\nUPI transaction ID: ${utr||"(see screenshot)"}\nPayment screenshot file: ${proof}\nProject: ${type} / ${stage} / ${nd.join(", ")}\nLocation: ${d.location||"-"}  Area: ${d.area||"-"}`:"Hi JD Creations")}`;
  const nav=(next:()=>void,ok=true,label="Continue")=><div className="mt-6 flex gap-3">{s>0&&s<6&&<button type="button" className="rounded-full border border-sand px-6 py-3" onClick={()=>go(s-1)}>Back</button>}<button className="btn flex-1" disabled={!ok||busy} onClick={next}>{label}</button></div>;
  return <section id="start" className="mx-auto max-w-3xl scroll-mt-4 px-5 py-8">
    <ol className="mb-5 flex gap-2" aria-label="Progress">{labels.map((l,i)=><li key={l} aria-current={grp[s]===i?"step":undefined} className="flex-1"><div className={"h-1.5 rounded-full transition-colors "+(grp[s]>=i?"bg-brand":"bg-sand")}/><span className={"mt-1 block text-xs "+(grp[s]===i?"font-semibold":"text-stone")}>0{i+1} {l}</span></li>)}</ol>
    <div key={s} className="step card p-6 md:p-8" aria-live="polite">
    {s===0&&<><h2 className="display text-4xl">What are you working on?</h2><div className="mt-5 grid gap-3 sm:grid-cols-2">{types.map(t=><Opt key={t} t={t} on={type===t} f={()=>{setType(t);track("project_type_selected",{type:t})}}/>)}</div>{nav(()=>go(1),!!type)}</>}
    {s===1&&<><h2 className="display text-4xl">Where are you currently in your project?</h2><div className="mt-5 grid gap-3 sm:grid-cols-2">{stages.map(t=><Opt key={t} t={t} on={stage===t} f={()=>setStage(t)}/>)}</div>{nav(()=>go(2),!!stage)}</>}
    {s===2&&<><h2 className="display text-4xl">What would you like help with?</h2><p className="mt-1 text-stone">Select all that apply.</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{needs.map(t=><Opt key={t} t={t} on={nd.includes(t)} f={()=>setNd(nd.includes(t)?nd.filter(x=>x!==t):[...nd,t])}/>)}</div>{nav(()=>go(3),nd.length>0)}</>}
    {s===3&&<><h2 className="display text-4xl">A few details</h2><p className="mt-1 text-stone">Name and phone are required. The rest is optional.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-medium">Your name<input className="field mt-1" autoComplete="name" value={d.name} onChange={set("name")}/></label>
      <label className="text-sm font-medium">WhatsApp / phone<input className="field mt-1" type="tel" autoComplete="tel" value={d.phone} onChange={set("phone")}/></label>
      <label className="text-sm font-medium">Email<input className="field mt-1" type="email" autoComplete="email" value={d.email} onChange={set("email")}/></label>
      <label className="text-sm font-medium">Approximate area<input className="field mt-1" placeholder="1200 sq.ft." value={d.area} onChange={set("area")}/></label>
      <label className="text-sm font-medium sm:col-span-2">Project location<input className="field mt-1" placeholder="Delhi / Gurgaon / Noida / etc." value={d.location} onChange={set("location")}/></label>
      <label className="text-sm font-medium sm:col-span-2">Tell us briefly about your project<textarea rows={4} className="field mt-1" placeholder="Tell us what you're planning, what you're confused about, or what you'd like to discuss..." value={d.notes} onChange={set("notes")}/></label>
      <label className="text-sm font-medium sm:col-span-2">Floor plan, site plan, drawings or photos (optional)<input type="file" multiple className="field mt-1" onChange={e=>setFiles(Array.from(e.target.files||[]).map(f=>f.name))}/>
      {/* INTEGRATION POINT: upload to Vercel Blob / S3 via a signed-upload API route. Files are not stored yet. */}
      {files.length>0&&<span className="mt-1 block text-xs text-stone">Upload storage isn’t connected yet. Please share these on WhatsApp after booking.</span>}</label></div>
      {nav(()=>go(4),valid)}</>}
    {s===4&&<><p className="text-stone">Your next step</p><h2 className="display text-4xl">Online Design Consultation</h2>
      <p className="mt-3">Based on your requirements, a JD Creations Online Design Consultation is the right starting point.</p>
      <p className="mt-4 flex items-baseline gap-3"><span className="display text-5xl text-brand">₹{BRAND.price}</span><span className="text-stone">30–45 minutes · Online · One-on-one</span></p>
      <ul className="mt-5 space-y-2">{includes.map(i=><li key={i}><span aria-hidden className="text-brand">✓ </span>{i}</li>)}</ul>
      <div className="mt-6"><ScopeNotice/></div>{nav(()=>go(5),true,`BOOK CONSULTATION — ₹${BRAND.price}`)}</>}
    {s===5&&<><h2 className="display text-4xl">Pay ₹{BRAND.price} by UPI</h2><p className="mt-1 text-stone">Consultation only. Design and execution services are quoted separately.</p>
      <div className="mt-5 grid items-center gap-6 sm:grid-cols-[auto_1fr]"><div className="mx-auto rounded-2xl border border-sand bg-white p-3"><QRCodeSVG value={upi} size={190} title="UPI QR code"/><p className="mt-2 text-center text-xs text-stone">Scan with any UPI app</p></div>
      <div><a href={upi} className="btn w-full sm:hidden">Pay ₹{BRAND.price} in my UPI app</a>
      <p className="mt-4 text-sm text-stone sm:mt-0">UPI ID</p><div className="flex items-center gap-2"><code className="rounded-lg bg-sand/60 px-3 py-2 font-semibold">{UPI_ID}</code><button type="button" className="rounded-full border border-sand px-4 py-2 text-sm" onClick={()=>{navigator.clipboard?.writeText(UPI_ID);setCopied(true)}}>{copied?"Copied":"Copy"}</button></div>
      <p className="mt-2 text-sm text-stone">Pay exactly ₹{BRAND.price}. Only this UPI ID is valid for JD Creations.</p></div></div>
      <div className="mt-6 grid gap-4"><label className="text-sm font-medium">After paying, upload the payment screenshot (required)<input type="file" accept="image/png,image/jpeg,image/webp" className="field mt-1" onChange={e=>upload(e.target.files?.[0])}/></label>
      {proof&&<p className="text-sm font-medium text-[#1f7a4d]">✓ Screenshot uploaded</p>}
      <label className="text-sm font-medium">UPI transaction ID (optional)<input className="field mt-1" value={utr} onChange={e=>setUtr(e.target.value)}/></label></div>
      {err&&<p role="alert" className="mt-4 text-warn">{err}</p>}{nav(toSlots,!!proof,busy?"Please wait…":"Continue to schedule")}</>}
    {s===6&&<><h2 className="display text-4xl">Choose your preferred slot</h2><p className="mt-1 text-stone">Times are in IST.</p>
      <div className="mt-5 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Date">{days.map(x=><button key={x.date} className="opt shrink-0 !p-3 text-center" aria-pressed={day===x.date} onClick={()=>{setDay(x.date);setTime("")}}>{new Date(x.date).toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})}</button>)}</div>
      {day&&<div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Time">{days.find(x=>x.date===day)?.times.map(t=><button key={t} className="opt !px-5 !py-2" aria-pressed={time===t} onClick={()=>setTime(t)}>{t}</button>)}</div>}
      {err&&<p role="alert" className="mt-4 text-warn">{err}</p>}{nav(book,!!time,"Confirm slot")}</>}
    {s===7&&done&&<><h2 className="display text-4xl">Your slot is reserved 🎉</h2>
      <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">{[["Name",d.name],["Consultation","Online Design Consultation"],["Date & time",when],["Duration",done.duration],["Meeting",done.method]].map(([k,v])=><div key={k} className="contents"><dt className="text-stone">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl>
      <p className="mt-5 rounded-xl bg-sand/50 p-4 text-sm"><b>Last step:</b> tap the WhatsApp button below and send the message. JD Creations will check your UPI payment and share the meeting link there.</p>
      <p className="mt-4 font-semibold">Before your consultation, prepare:</p><ul className="list-disc pl-5 text-stone"><li>Floor plans</li><li>Site photographs</li><li>Existing drawings</li><li>Inspiration/reference images</li><li>Your questions</li></ul>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row"><a className="btn !bg-[#1f7a4d]" href={wa} target="_blank" rel="noopener">Send details on WhatsApp</a><a className="btn" href={ics} download="jd-creations-consultation.ics">Add to Calendar</a></div></>}
    </div></section>}
