# DR ALLWYN DENTAL — Clinic Website

*Healthy Smile, Confident You* · Erode, Tamil Nadu, India

A multi-page dental clinic website built with **React 18 (JavaScript) + Vite + Tailwind CSS**, using React Router, Framer Motion, Lucide icons, Swiper, React Hook Form and React Helmet Async.
Every route is **prerendered to static HTML** at build time, so search engines can crawl it. The browser then hydrates the page into the full React app.

---

## Quick start

```bash
npm install
cp .env.example .env        # then edit values
npm run dev                 # http://localhost:5180
npm run build               # production build + prerender → dist/
npm run preview             # serve dist/ like Netlify/Vercel (clean URLs, real 404)
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Client build → SSR build → `scripts/prerender.mjs` (static HTML per route, `404.html`, `sitemap.xml`, `robots.txt`) |
| `npm run build:spa` | Client-only build (no prerendering) |
| `npm run preview` | Preview the production build locally |
| `npm run images` | Regenerate responsive AVIF/WebP/JPEG photos, logo crops, favicons and the social image |

Requires Node 18+.

---

## Before launch: the clinic must confirm these

The site **does not invent clinic information**. Anything unconfirmed is hidden or clearly marked as a draft.

1. **`src/config/clinic.js`**: phone numbers, WhatsApp, email, full address, map URLs, Google review links, business hours, social links. A value left as `null` is hidden everywhere: header, footer, contact page, floating buttons, mobile bar and structured data.
2. **Treatments**: once the clinic confirms a treatment *and* a dentist approves its wording, add its slug to `APPROVED_TREATMENTS` in `src/data/treatments/index.js`.
3. **Invisalign**: set `invisalignProvider: true` **only** if the clinic is an authorised provider. Until then the site uses the generic term "clear aligners".
4. **Doctors**: replace the placeholders in `src/data/doctors.js`, add photos to `public/images/doctors/` and set `status: 'published'`.
5. **Reviews**: add only genuine reviews to `src/data/reviews.js`. The testimonials section stays hidden while the list is empty.
6. **Smile gallery**: add only consented, genuine cases to `galleryCases` in `src/data/gallery.js`. The drawn demo illustrations show only in review mode and are always labelled as illustrations.
7. **Facilities and technology**: set `verified: true` in `src/data/facilities.js` for equipment the clinic actually has.
8. **Statistics**: `clinic.verified.highlights` (patient counts, years, awards) stays empty until verified.
9. **Blog**: each article needs a dentist's review. Then set `status: 'published'` and `review: { by, date }` in `src/data/blog.js`.
10. **Policies**: `src/data/policies.js` contains drafts. Text in `[square brackets]` must be completed, and the clinic's legal adviser must approve the policies.
11. **Tamil**: UI, homepage, forms, FAQs and patient instructions are translated (`src/locales/ta.js`, `src/data/faqs.js`, `src/data/infoPages.js`). The doctor must approve the clinical wording. Detailed treatment pages and blog articles show an English-only note until a Tamil version is approved.
12. **Photography**: images in `assets-src/photos/` are **Unsplash-licensed stock placeholders**. They are not the clinic, its doctors or its patients. Replace them with genuine clinic photos (same file names), then run `npm run images`.
13. Set **`VITE_SHOW_DRAFTS=false`** for the public launch.

### Review mode vs launch mode

| `VITE_SHOW_DRAFTS` | Behaviour |
| --- | --- |
| `true` (review) | All draft content is visible with "Draft" badges, there is a yellow banner, and **every page is `noindex`** |
| `false` (launch) | Only approved content is built and listed in the sitemap. Draft URLs return 404. Pages are indexable |

---

## Environment variables (`.env.example`)

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Production URL, used for canonical URLs, Open Graph tags, sitemap and structured data |
| `VITE_SHOW_DRAFTS` | Review vs launch mode (see above) |
| `VITE_APPOINTMENT_API_URL` | POST endpoint for appointment requests |
| `VITE_CONTACT_API_URL` | POST endpoint for contact enquiries |
| `VITE_GA4_ID` | Google Analytics 4 ID. Loads **only after cookie consent** |
| `VITE_GOOGLE_SITE_VERIFICATION` | Search Console verification token |
| `VITE_CAPTCHA_SITE_KEY` | Optional public captcha key (the backend verifies it) |
| `VITE_FIREBASE_*` | Firebase web config. Appointment requests and contact enquiries are stored in Firestore (`appointments`, `enquiries`) |

`VITE_*` values are public. Never put secrets in them.

## Appointment and contact backend

### Firebase / Firestore (configured)
1. Firebase console → **Build → Firestore Database → Create database** (production mode, region `asia-south1` Mumbai).
2. Publish the rules in `firestore.rules`: paste them into Firestore → Rules, or run `npx firebase-tools deploy --only firestore:rules`.
   The rules let the website **create** validated requests only. Nobody can read, change or delete them from the website.
3. Read the requests in Firebase console → Firestore → `appointments` / `enquiries`.
4. On Vercel or Netlify, add the same `VITE_FIREBASE_*` values as environment variables. `.env` is not committed.

The SDK (Firestore Lite) loads only when a form is submitted. A custom `VITE_APPOINTMENT_API_URL` / `VITE_CONTACT_API_URL` takes priority over Firebase if it is set.

### Admin panel (`/admin`)
Staff sign in at **`/admin`**, using the "Admin" button with the logo in the top bar or the lock link in the footer. The panel has a sidebar with four sections:
- **Overview**: live charts for bookings received, money collected, bookings and collections by branch, top dental problems, booking status, how patients booked (website, phone or walk-in) and payment modes. Filter by 7 days, 30 days, 90 days, 12 months or all time, and by branch.
- **Appointments**: every booking. Filter by branch, status, date and payment, and search by name, mobile or problem. Change the status, record the bill and payment, add notes, call or WhatsApp the patient, add phone or walk-in bookings, and export to CSV.
- **Payments**: fee, amount paid, balance, mode (cash, UPI, card, bank, insurance) and date for each patient. Shows totals for billed, collected and due, with filters by month, branch, status and mode, plus a CSV export.
- **Enquiries**: contact-form messages with status tracking.

**Creating an admin account** (Firebase console, about 2 minutes):
1. **Authentication → Sign-in method**: enable **Email/Password**.
2. **Authentication → Users → Add user**: enter the staff member's email and a strong password, then copy the **User UID**.
3. **Firestore → Start collection** `admins` → **Document ID** = that UID → add a field `email` (string) → Save.
4. Publish the latest `firestore.rules`.

Signing in with an account that is not in `admins` shows "No admin access yet" with the UID to copy. To remove access, delete the `admins/<uid>` document or disable the user.

### Custom endpoint

`src/services/api.js` sends JSON to the configured endpoint:

```json
{ "type": "appointment", "name": "…", "mobile": "…", "email": "…", "treatment": "…",
  "date": "2027-01-15", "time": "10:30 | Morning", "doctor": "…", "message": "…",
  "consent": true, "language": "en", "submittedAt": "…", "source": "website" }
```

- The patient sees a confirmation **only when the endpoint returns HTTP 2xx**. That confirmation says the request still needs clinic confirmation.
- With no endpoint configured, the form tells patients to contact the clinic directly. It never fakes success.
- A hidden honeypot field (`company`) is used to catch bots. The backend should reject submissions where it is filled, and should rate-limit requests.
- Suitable backends include a Vercel/Netlify serverless function that emails or stores the request, Formspree, Google Apps Script, or a CRM webhook. Store requests securely; the forms deliberately avoid collecting detailed medical information.
- The **WhatsApp** option builds a pre-formatted message and appears once `clinic.whatsapp` is set.
- Time slots are generated from `businessHours`. Until hours are configured, patients choose Morning, Afternoon or Evening.

---

## Deployment

**Vercel:** import the repository. `vercel.json` sets the build command, `dist` output, clean URLs and security headers.
**Netlify:** import the repository. `netlify.toml` sets the build, cache and security headers.

Every route has its own `index.html`, so no SPA catch-all rewrite is needed. Unknown URLs get `404.html` with a real 404 status. Add the environment variables in the host's dashboard. HTTPS is automatic on both.

After deploying: submit `https://<domain>/sitemap.xml` in Google Search Console.

---

## Project structure

```
src/
  animations/   Framer Motion variants
  components/   ui/ layout/ home/ forms/ seo/ treatments/
  config/       clinic.js  ← all clinic details
  data/         treatments/ (categories + content), blog, doctors, reviews,
                gallery, faqs, facilities, infoPages, policies, images
  hooks/        useLanguage (EN/TA), useScrollPosition
  layouts/      MainLayout (header, footer, floating actions, consent)
  locales/      en.js, ta.js
  pages/        Home, About, Doctors, SmileGallery, Reviews, Appointment,
                Contact, Faqs, InfoPage, NotFound, treatments/, blog/, policies/
  services/     api.js (backend), analytics.js (consent-gated GA4)
  utils/        seo.js (schema builders), format.js, icons.js
  App.jsx  main.jsx  entry-server.jsx  index.css
scripts/        optimize-images.mjs, prerender.mjs
assets-src/     original logo + source photos (not deployed)
public/         logo.webp, favicon.ico, icons, images/, robots.txt, sitemap.xml
```

### Adding a treatment
Add an object to the relevant file in `src/data/treatments/`. Use the same shape as the existing entries: `slug`, `category`, `name`, `nameTa`, `summary`, `summaryTa`, `what`, `who`, `symptoms`, `options`, `steps`, `benefits`, optional `risks`, `aftercare` and `duration` (category defaults are used otherwise), `faqs` and `related`. Its page, mega-menu entry, booking-form option, structured data and sitemap entry are generated automatically.

## Logo
The square logo is used as supplied (`public/logo.webp`, footer). The header uses the crown-and-tooth emblem **cropped from that logo**, next to the clinic name. If the clinic has an official horizontal or vector logo, swap it into `src/components/ui/Logo.jsx`.

## Verified quality checks (local, Lighthouse mobile emulation)
Lighthouse scores vary between runs and machines. Re-run them on the deployed site.

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Home (review mode) | 100 | 100 | 100 | 69* |
| Root canal treatment page (review mode) | 100 | 100 | 100 | 69* |
| Home (launch mode) | 89 | 100 | 100 | 100 |
| Contact (launch mode) | 93 | 100 | 100 | 100 |

\* In review mode every page is deliberately `noindex`.

Other checks: no hydration or console errors across all page types; no horizontal overflow at 390 px; the appointment form validates input and never shows success without a 2xx response; animations respect `prefers-reduced-motion`.

---

Designed & Developed by **DataZync** · [www.datazync.com](https://www.datazync.com) (the footer credit can be turned off in `clinic.credit`).
Placeholder photography: [Unsplash](https://unsplash.com) (Unsplash License).
