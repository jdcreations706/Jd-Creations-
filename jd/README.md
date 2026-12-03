# JD Creations — Online Consultation Landing Page
Next.js 15 · TypeScript · Tailwind 4. Flow: Instagram → questions → ₹499 UPI payment → screenshot upload → slot → WhatsApp.

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```

## Payment (UPI only)
- UPI ID is set in `lib/content.ts` (`UPI_ID`). QR code and mobile "Pay in UPI app" button are generated from it with ₹499 filled in.
- Visitor uploads a payment screenshot, picks a slot, then sends details to your WhatsApp.
- **Screenshots can be faked.** Check the money arrived in your bank/UPI app before sharing the meeting link.

## Google Drive setup (stores screenshots + locks slots)
1. In Google Drive create a folder (e.g. `JD Consultations`). Open it and copy the ID from the URL (`.../folders/<ID>`).
2. Go to script.google.com → New project → paste `google-apps-script/Code.gs`. Set `SECRET` (any long random string) and `FOLDER_ID`.
3. Deploy → New deployment → type **Web app** → Execute as **Me**, Who has access **Anyone** → Deploy → authorise → copy the Web app URL (ends in `/exec`).
4. In Vercel → Settings → Environment Variables add `GOOGLE_SCRIPT_URL` (that URL) and `GOOGLE_SCRIPT_SECRET` (same string as `SECRET`), plus `NEXT_PUBLIC_WHATSAPP_NUMBER`. Redeploy.
5. Each booking creates a `slot_DATE_TIME.txt` file with the client's details in the same folder, next to their screenshot. Taken slots disappear from the page.
If you edit the script later, use Deploy → Manage deployments → Edit → New version.

## Deploy to Vercel
1. Push to GitHub, then vercel.com → Add New → Project → import the repo → Deploy.
2. Add the environment variables above, redeploy.

## Connect your GoDaddy domain
1. Vercel → Settings → Domains → add your domain and `www`.
2. Vercel shows the exact DNS records. In GoDaddy → My Products → Domain → DNS, add those values and remove conflicting A/CNAME records for the same names (leave MX alone).
3. Wait for propagation; HTTPS is issued automatically. Update `NEXT_PUBLIC_SITE_URL`, redeploy.

## Edit content
Copy, options, FAQ, refund policy: `lib/content.ts`. Colours: `app/globals.css`. Portfolio/testimonials: `components/Sections.tsx`.
Not built: automatic payment verification, calendar sync/meeting links (see `INTEGRATION POINT` comments).
