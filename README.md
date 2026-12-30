# Marlow Dental — Toronto Clinic Concept (v2)

A polished boutique dental studio concept site built for **Queen Street West, Toronto**, featuring an interactive tooth-shade whitening planner, server-side insurance estimator, sculpted anatomical before/after showcase, and real Vercel serverless consultation APIs.

> **Concept disclaimer:** Marlow Dental is a fictional clinic. Clinician profiles, reviews, and booking records are sample/demo data.

## Highlights

- **Fast, clean architecture:** Extracted ~414 KB of inline base64 images into cacheable static files under `/images/` and dropped initial HTML from **600 KB → ~20 KB**.
- **Interactive Shade Planner:** Keyboard-accessible (`←`/`→`/`Home`/`End`) tooth-shade guide (`B1`–`A3.5`) with live shade bridge, coverage toggle (`0%`/`50%`/`80%`), animated price transitions, and seamless carry-over into booking.
- **Cohesive Team Portraits:** Matching daylight studio portraits for Dr. Elena Marlow, Dr. Daniel Osei, and Nina Kaur, RDH.
- **Treatments & Live Cost Calculator:** Category filters, included-care checklists, and multi-treatment insurance estimator powered by `POST /api/estimate`.
- **Upgraded Before & After Showcase:** Sculpted anatomical dental arch SVG with smooth comparison slider, auto-sweep hint, and keyboard support.
- **Real Consultation Backend (`/api/*`):**
  - `GET /api/health` — runtime status & active storage mode
  - `GET /api/catalog` — canonical treatments, pricing, shades, team & reviews
  - `POST /api/estimate` — server-side shade & multi-treatment insurance calculator
  - `GET /api/availability?date=YYYY-MM-DD` — live clinic-hours slot schedule
  - `POST / GET / DELETE /api/consultations` — validated booking, signed token lookup, double-booking guard, cancellation & optional Resend/Upstash/Supabase adapters
  - `GET /api/calendar` — downloadable RFC 5545 `.ics` calendar invite
- **Motion & Accessibility:** Frosted sticky navbar with sliding active indicator & scroll progress bar, live `America/Toronto` open/closed status pill, smooth CSS Grid accordions, light/dark theme toggle, `prefers-reduced-motion` support, and focus-safe dialogs.

## Local Development & Verification

```bash
# Run local static + serverless API dev server (Node 20+)
npm run dev

# Run automated backend API smoke test (10 checks)
npm run check
```

## Optional Production Environment Variables (Vercel)

Works out-of-the-box in `stateless-demo` mode with HMAC-signed tokens. To enable persistent storage and real email confirmations:

- `BOOKING_SECRET` — secret used to sign consultation lookup & calendar tokens
- `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` — persistent booking store
- `SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY` — alternative Postgres persistence
- `RESEND_API_KEY` & `RESEND_FROM` — automated confirmation emails
