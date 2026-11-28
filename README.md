# MK Traders E-Waste Recycling — Corporate B2B Website

Multi-page corporate B2B website and lead-generation platform for **MK Traders E-Waste**, built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase** (with automatic local SQLite fallback).

## Pages & Features

- `/` — Conversion-focused B2B Homepage (hero CTAs, services overview, industries, MPCB/CPCB EPR compliance highlights, 4-step workflow, embedded enquiry form)
- `/about` — Company overview, mission, vision, and facility safeguards
- `/e-waste-recycling` — Authorized WEEE recycling workflow and consented Schedule-I categories (`400 MT/A`)
- `/it-asset-disposal` — Corporate ITAD services for desktops, laptops, servers, networking gear, and peripherals
- `/copper-cable-recycling` — Insulated copper wire, PVC cable, druid jelly-filled cable, and aluminium cable processing (`1000 MT/A`)
- `/industries` — Dedicated solutions for IT companies, corporate offices, manufacturing plants, data centres, educational institutions, and commercial organisations
- `/compliance` — Interactive MPCB Consent to Operate PDF viewer + download and CPCB EPR registration status
- `/contact` — Direct call (`+91 7208390966`), WhatsApp integration, Google Maps embed (`Village: Valivali, Survey No: 80/2, Dist. Thane, Maharashtra`), and enquiry forms
- `/admin` & `/admin/login` — Protected B2B enquiry & pickup lead management dashboard with filtering, status workflow, internal notes, and CSV export

## Backend & Supabase Configuration

The application includes complete Supabase PostgreSQL and Auth support (`src/lib/supabase/`, `supabase/schema.sql`) and automatically falls back to local persistent SQLite (`data/mk-traders.db` via Node's built-in `node:sqlite`) when Supabase environment variables are absent.

To enable Supabase Cloud in production:

1. Create a Supabase project and execute `supabase/schema.sql` in the SQL Editor.
2. Create an admin user in Supabase Authentication.
3. Configure `.env.local` (or deployment environment variables) using `.env.example`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_ALLOWED_EMAILS`
4. For local env-based admin login (when Supabase Auth is not configured), set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET`.

## Development & Build

```bash
npm install
npm run dev
```

Verify production build:

```bash
npm run lint
npm run build
npm run start
```
