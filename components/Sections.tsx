import Image from "next/image";
import {BRAND,notIncluded,flow,steps,why,services,portfolio,faqs} from "@/lib/content";
const W="mx-auto max-w-5xl px-5 py-14 md:py-20";
const cta=`BOOK YOUR CONSULTATION — ₹${BRAND.price}`;
export function Hero(){return <header className="mx-auto max-w-5xl px-5 pt-6 pb-10 md:pt-10">
  <Image src="/logo.png" alt="JD Creations" width={150} height={150} priority className="-ml-3 h-24 w-24 object-contain md:h-28 md:w-28"/>
  <div className="hero mt-4 max-w-2xl"><h1 className="display text-5xl md:text-7xl">Have a project in mind? Let’s figure out the right way forward.</h1>
  <p className="mt-6 text-lg leading-relaxed text-stone">Get a 1-on-1 online consultation with JD Creations to discuss your project, requirements, ideas and the right design approach before committing to a complete design service.</p>
  <p className="mt-6 flex items-baseline gap-3"><span className="display text-5xl text-brand">{BRAND.count}</span><span className="text-stone">consultations/bookings served</span></p>
  <div><a href="#start" className="btn mt-7 w-full md:w-auto" data-cta>{cta}</a><p className="mt-3 text-sm text-stone">Online • One-on-one • Professional guidance</p></div></div></header>}
export function ScopeNotice(){return <aside className="rounded-2xl border-2 border-warn/60 bg-[#faf0ea] p-6" aria-labelledby="note">
  <h3 id="note" className="display text-3xl">Please note</h3>
  <p className="mt-2 font-semibold">₹{BRAND.price} covers ONLY the online consultation.</p>
  <p className="mt-3 text-sm">The consultation fee does not include:</p>
  <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">{notIncluded.map(i=><li key={i}><span aria-hidden className="text-warn">✕ </span>{i}</li>)}</ul>
  <p className="mt-4 text-sm">If you decide to proceed with a design or execution service after the consultation, the required service will be discussed and quoted separately.</p>
  <ol className="mt-5 flex flex-wrap items-center gap-2 text-sm font-medium">{flow.map((f,i)=><li key={f} className="flex items-center gap-2"><span className="rounded-full bg-white px-3 py-1 ring-1 ring-sand">{f}</span>{i<flow.length-1&&<span aria-hidden className="text-gold">›</span>}</li>)}</ol></aside>}
export function Trust(){return <section className="bg-ink text-ivory"><div className={W}>
  <h2 className="display text-4xl md:text-5xl">Trusted by {BRAND.count} clients</h2>
  <p className="mt-2 text-ivory/70">{BRAND.count} bookings served</p>
  <ul className="mt-7 flex flex-wrap gap-2">{services.map(s=><li key={s} className="rounded-full border border-ivory/25 px-4 py-2 text-sm">{s}</li>)}</ul>
  {/* TESTIMONIALS: add real, permissioned quotes here. Nothing is fabricated. */}
  <p className="mt-8 text-sm text-ivory/50">Client testimonials will appear here.</p></div></section>}
export function HowItWorks(){return <section id="how" className={W}><h2 className="display text-4xl md:text-5xl">How it works</h2>
  <ol className="mt-8 grid gap-4 md:grid-cols-5">{steps.map(([t,d],i)=><li key={t} className="card p-5"><span className="display text-3xl text-gold">{i+1}</span><h3 className="mt-2 font-semibold">{t}</h3><p className="mt-1 text-sm text-stone">{d}</p></li>)}</ol></section>}
export function Portfolio(){return <section className="bg-sand/50"><div className={W}><h2 className="display text-4xl md:text-5xl">Our work</h2>
  <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">{portfolio.map((p,i)=><figure key={p} className={"flex aspect-[4/5] items-end rounded-2xl p-4 "+(i===0?"md:row-span-2 md:aspect-auto":"")} style={{background:"linear-gradient(160deg,#d9ccb4,#b9a98c)"}}><figcaption className="text-sm font-semibold">{p}<span className="block text-xs font-normal text-ink/60">Project photo coming soon</span></figcaption></figure>)}</div>
  {/* Replace placeholders with real project images in /public/portfolio. */}</div></section>}
export function Why(){return <section className={W}><h2 className="display text-4xl md:text-5xl">Why consult JD Creations?</h2>
  <ul className="mt-6 grid gap-3 md:grid-cols-2">{why.map(w=><li key={w} className="card flex gap-3 p-4"><span aria-hidden className="text-brand">✓</span>{w}</li>)}</ul></section>}
export function FAQ(){return <section className="mx-auto max-w-3xl px-5 py-14"><h2 className="display text-4xl md:text-5xl">Questions</h2>
  <div className="mt-6 space-y-3">{faqs.map(([q,a])=><details key={q} className="card p-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 text-stone">{a}</p></details>)}</div></section>}
export function Footer(){return <footer className="bg-ink px-5 pb-28 pt-16 text-center text-ivory md:pb-16">
  <h2 className="display mx-auto max-w-2xl text-4xl md:text-5xl">Your project deserves the right starting point.</h2>
  <p className="mx-auto mt-4 max-w-md text-ivory/70">Let’s discuss it before you spend on the wrong solution.</p>
  <a href="#start" className="btn mt-7 !bg-ivory !text-ink" data-cta>{cta}</a>
  <p className="display mt-14 text-2xl">JD CREATIONS</p><p className="text-ivory/60">{BRAND.tag}</p></footer>}
export function StickyCta(){return <div className="fixed inset-x-0 bottom-0 z-20 bg-ivory/95 p-3 backdrop-blur md:hidden"><a href="#start" className="btn w-full" data-cta>{cta}</a></div>}
