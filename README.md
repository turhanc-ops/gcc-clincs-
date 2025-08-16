
# AestheticsHub Dubai — Aesthetic Clinics Directory (Niche Clone)

A fast, niche directory for **Dubai aesthetics**: Botox, fillers, lasers, teeth whitening, hair transplant & more.  
Uses **Next.js + Tailwind**. Pages are generated from a CSV file (`/data/clinics.csv`).  
Monetize with **Sponsored** listings via a Stripe hosted checkout link.

## Features
- 🔎 Search + filters (category, area)
- ⭐ Featured & Sponsored badges, with sorting boost
- 📄 SEO-friendly static detail pages
- 📥 Claim form (SMTP email)
- 💰 Monetization: add your Stripe Checkout link in `.env.local`

## Quickstart
```bash
npm install
cp .env.example .env.local
npm run dev
# edit data/clinics.csv, then:
npm run build && npm start
```
Deploy on **Vercel** and add the same env vars there.

## CSV Columns
`name, category, area, address, phone, website, google_rating, open_hours, featured, sponsored, lat, lng`

## Monetization (MVP)
- Set `NEXT_PUBLIC_STRIPE_PRICE_URL` in `.env.local`.
- When a clinic pays, toggle `sponsored=true` and redeploy.

## Next steps
- Add reviews, photos, and map embeds per clinic.
- Expand to **Abu Dhabi** and **GCC** by adding rows or new projects.
