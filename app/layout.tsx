import type {Metadata} from "next";
import {Cormorant_Garamond,Hanken_Grotesk} from "next/font/google";
import Script from "next/script";
import "./globals.css";
const d=Cormorant_Garamond({subsets:["latin"],weight:["500","600"],variable:"--f-display"});
const s=Hanken_Grotesk({subsets:["latin"],variable:"--f-sans"});
const title="JD Creations | Online Architecture & Interior Design Consultation";
const description="Book a one-on-one online design consultation with JD Creations for architecture, interiors, space planning, commercial spaces and construction guidance.";
export const metadata:Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),title,description,
  openGraph:{title,description,type:"website",siteName:"JD Creations",images:["/logo.png"]},twitter:{card:"summary_large_image",title,description,images:["/logo.png"]}};
export default function RootLayout({children}:{children:React.ReactNode}){
  const ga=process.env.NEXT_PUBLIC_GA_ID;
  return <html lang="en" className={d.variable+" "+s.variable}><body>{children}
    {ga&&<><Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive"/><Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga}');`}</Script></>}
  </body></html>}
