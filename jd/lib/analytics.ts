// Events: landing_visit, questionnaire_started, project_type_selected, questionnaire_completed,
// cta_clicked, payment_initiated, payment_successful, booking_completed
export function track(event:string,props:Record<string,unknown>={}){
  if(typeof window==="undefined")return;
  const w=window as any; w.gtag?.("event",event,props); w.fbq?.("trackCustom",event,props); // add other tools here
}
