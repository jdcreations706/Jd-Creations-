# JD Creations — Online Consultation Landing Page
Next.js 15 · TypeScript · Tailwind 4. Flow: Instagram → questions → ₹499 UPI payment → screenshot upload → slot → WhatsApp.

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```

## Payment (UPI only)
- UPI ID `dhruvkumaar07@oksbi` is set in `lib/content.ts` (`UPI_ID`). The QR code and the mobile "Pay in UPI app" button are generated from it with ₹499 pre-filled.
- The visitor uploads a payment screenshot (`/api/proof`, stored in Vercel Blob), picks a slot (`/api/book`), then sends the details to your WhatsApp.
- **Screenshots can be faked.** Before sharing the meeting link, check the money actually arrived in your bank/UPI app (the message includes the transaction ID and screenshot link).
- Slots are locked in Blob (`slots/…`), so two people cannot book the same slot.

## Setup on Vercel
1. Push to GitHub, then vercel.com → Add New → Project → import the repo → Deploy.
2. Project → Storage → Create **Blob** store → connect to the project (private store; works via `BLOB_STORE_ID`, no token needed). Screenshots are private: open them from Storage → your Blob store → Browser, using the file name sent in the WhatsApp message.
3. Settings → Environment Variables: set `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_SITE_URL`, optional `SLOT_TIMES`, `NEXT_PUBLIC_GA_ID`. Redeploy.

## Connect your GoDaddy domain
1. Vercel → Settings → Domains → add your domain and `www`.
2. Vercel shows the exact DNS records. In GoDaddy → My Products → Domain → DNS, add those values and remove conflicting A/CNAME records for the same names (leave MX alone).
3. Wait for propagation; HTTPS is issued automatically. Update `NEXT_PUBLIC_SITE_URL`, redeploy.

## Edit content
Copy, options, FAQ, refund policy: `lib/content.ts`. Colours: `app/globals.css`. Portfolio/testimonials: `components/Sections.tsx`.
Not built: automatic payment verification, calendar sync/meeting links (see `INTEGRATION POINT` comments).
