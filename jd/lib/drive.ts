// Talks to google-apps-script/Code.gs (deployed as a Web app). Files are saved in YOUR Google Drive folder.
export async function drive(action:string,payload:object={}){
  const url=process.env.GOOGLE_SCRIPT_URL,secret=process.env.GOOGLE_SCRIPT_SECRET;
  if(!url||!secret)throw new Error("Google Drive isn’t configured (set GOOGLE_SCRIPT_URL and GOOGLE_SCRIPT_SECRET).");
  const r=await fetch(url,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify({secret,action,...payload}),redirect:"follow"});
  const j=await r.json().catch(()=>{throw new Error("Drive script gave an invalid response. Check the Web app deployment settings.")});
  if(j.error)throw new Error(String(j.error));return j}
