// JD Creations: Google Drive receiver. Paste into script.google.com, set the two constants, then Deploy > Web app.
const SECRET = "CHANGE_THIS_TO_A_LONG_RANDOM_STRING";   // must equal GOOGLE_SCRIPT_SECRET in Vercel
const FOLDER_ID = "PASTE_YOUR_DRIVE_FOLDER_ID";          // the part after /folders/ in the folder URL

function doPost(e) {
  const r = JSON.parse(e.postData.contents);
  if (r.secret !== SECRET) return out({ error: "unauthorized" });
  const folder = DriveApp.getFolderById(FOLDER_ID);
  if (r.action === "upload") {
    const file = folder.createFile(Utilities.newBlob(Utilities.base64Decode(r.data), r.mime, r.name));
    return out({ url: file.getUrl() });
  }
  if (r.action === "slots") {
    const keys = [], it = folder.getFiles();
    while (it.hasNext()) { const n = it.next().getName(); if (n.indexOf("slot_") === 0) keys.push(n.slice(5, -4)); }
    return out({ keys: keys });
  }
  if (r.action === "lock") {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const name = "slot_" + r.key + ".txt";
      if (folder.getFilesByName(name).hasNext()) return out({ ok: false });
      folder.createFile(name, r.note, MimeType.PLAIN_TEXT);
      return out({ ok: true });
    } finally { lock.releaseLock(); }
  }
  return out({ error: "bad action" });
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
