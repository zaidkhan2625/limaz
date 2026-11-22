# Limaz Enterprises website (Next.js)

New version of limaz.in, built with Next.js. Same pages as the old site:
Home, About, Makhana, Turmeric (Haldi), 3 Processing pages, Management, Docs, Gallery, Enquiry, Contact.

## 1. Add your images (important)
The images are NOT included. Copy them from the old site:

1. In Plesk → Files → `httpdocs`, download the **`assets`** folder and the **`documents`** folder.
2. Put both inside this project's **`public/`** folder, so you have:
   - `public/assets/img/logo.png`, `banner1.jpg`, `s1.jpg` … `h6.jpg`, `processing-haldi1.jpg` …
   - `public/documents/docs1.jpg` … `docs4.jpg`

The image names are the same as the old site, so they will just work.

## 2. Edit text, phone numbers, products
Everything is in **`lib/site.ts`** — company details, menu, products, processing steps, team, gallery list.
To-dos left there:
- `fssai:` add your FSSAI registration number
- `social:` add Facebook / Instagram / YouTube links
- `makhanaSteps`: the old Makhana Processing page could not be read, so check these steps
  (and add `image:` paths to them if that page had photos).

## 3. Run it on your computer
Needs Node.js 20+ (nodejs.org).
```
npm install
npm run dev        # open http://localhost:3000
```

## 4. Put it live

### Option A — Vercel (recommended, free)
1. Push this folder to GitHub, then import it on vercel.com.
2. In Vercel → Project → Domains, add `limaz.in` and `www.limaz.in`.
3. Change the DNS records where the domain is managed (Plesk DNS or your registrar) to the ones Vercel shows.
4. The enquiry form needs a form service on Vercel (no PHP there). Create a free form at
   web3forms.com or formspree.io and set env var `NEXT_PUBLIC_FORM_ENDPOINT` to its URL in Vercel.
   `vercel.json` already redirects the old `.php` addresses.

### Option B — keep your current Plesk hosting
1. `npm run build` → creates the **`out/`** folder (plain HTML/CSS/JS).
2. **Back up** the old `httpdocs` first (download it as a zip in Plesk).
3. Upload everything inside `out/` to `httpdocs` (keep your `assets` and `documents` folders).
4. The enquiry form uses `send-enquiry.php` (included), which emails `info@limaz.in`.
   `.htaccess` redirects the old `.php` addresses to the new pages.
