# SCAJE FIT landing page

One-page Next.js site. `npm install`, then `npm run dev` (or `npm run build && npm start`).

## Before going live

1. Copy `.env.example` to `.env.local`.
   - `NEXT_PUBLIC_SITE_URL`: the real domain. Canonical URL, sitemap and social cards use it (rebuild after changing).
   - `ENQUIRY_WEBHOOK_URL`: where enquiries are POSTed as JSON (CRM, Google Apps Script, Zapier...). Empty means the form hands off to WhatsApp.
2. Replace the photos in `public/images/` and `public/og.jpg` with real SCAJE FIT photos (same file names). Current ones are Unsplash stand-ins.
   Then remove the "Representative photo" badge in `src/components/Branches.tsx` and update the `alt` text in `src/data/`.
3. Add each branch's verified Google Maps link as `mapUrl` in `src/data/branches.ts`.
4. Logo files are `public/logo-dark.png` (used on the page) and `public/logo-light.png` (for dark backgrounds); the tab icon is `src/app/icon.png`.
5. Add street addresses to the structured data in `src/app/page.tsx` for better local search results.
6. The changing-room tile has no photo yet: see `src/components/Facilities.tsx`.
