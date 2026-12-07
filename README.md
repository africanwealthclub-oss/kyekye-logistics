# Kyekye Logistics — SAMPLE demo

**Fictional company. Sample data only — not a real business.**

Kyekye Logistics is a fictional Ghanaian logistics / transport company built as a
Nosyra preview demo: road, air and ocean freight, rail freight, warehousing,
last-mile delivery, supply chain management and customs clearance across Accra,
Kumasi, Takoradi, Tema Port and Tamale.

## Name check

"Kyekye Logistics" was verified unused by two exact-phrase web searches
(7 Dec 2026) — no firm with that name exists anywhere. Not Awa Logistics,
not DHL/FedEx/Maersk.

## Rebuild (v2, 7 Dec 2026)

Full rebuild from scratch per `~/workspace/user/files/Demo_Rebuild_Plan.txt`.
Design first in FigCraft (`design/kyekye-logistics-v2.figcraft`, 5 frames,
real Pexels photos in every slot, screenshots reviewed), then Next.js code
from that design. Tokens exported to `design/tokens-v2.tailwind.css`;
hero component code to `design/hero-code.tailwind.tsx`.

Changes vs the first build:
- Fonts switched Archivo + Inter → **Barlow Condensed + Barlow** (Google
  Fonts `@import` in `app/globals.css`; no `next/font/google`, no font files).
- Fleet long-haul card now uses its own photo (Pexels 5410923) — the old
  build reused the hero photo 2199293 twice.
- Services grid is the plan's six: Road, Air, Ocean/Sea, **Rail**, Warehousing,
  Last-Mile. Supply Chain Management and Customs Clearance are called out
  under the grid and in the footer.
- Quote modal: **full focus trap + focus return** to the opener, focus moves
  to the step heading on step change, and payment is a real choice
  (MTN MoMo / bank transfer / pay on pickup).
- Login-gate views on /admin and /customer now have a **skip link** and a
  `<main>` landmark (follow-up from the last round, closed here).
- Utility bar gained a location selector (Accra / Kumasi / Takoradi /
  Tema Port / Tamale); footer gained a Follow Us row.
- `/sitemap` and `/sitemap.xml` both return 200.

## What it does

- Homepage: 13 sections — utility bar, sticky header, hero with the
  signature tracking box, quick actions, 6 services, 4-step quote flow,
  coverage (Accra, Kumasi, Takoradi, Tema Port, Tamale), 4-card fleet strip,
  stats band (labelled SAMPLE), testimonials (labelled sample clients),
  news + sustainability, CTA banner, footer.
- Tracking: enter any of the 5 sample numbers — e.g. `KYK-GH-784512`
  (Accra → Kumasi, out for delivery) — for a timeline with date/time
  stamps, ETA, proof of delivery and SMS/email notification copy.
- Quote / booking: popup modal (never a separate page) — route + weight +
  service → instant GH₵ price options → sender/receiver + pickup date →
  pay (MoMo / bank transfer / pay-on-pickup) → label + tracking number.
  Bookings land in localStorage and appear in /customer and /admin.
- /admin: KPI cards, weekly bar chart, filterable shipments table, working
  CSV export. Demo login shown on the page: `demo@kyekye-logistics.com` /
  `demo123`. /customer: shipments + tracking, same demo login.
- No dashboard links on the public site. No Nosyra prices anywhere.
  Prices in GH₵ only.

## Run

```bash
npm install
npm run build
npm run start   # http://localhost:3000
```

## Deploy

- Repo: https://github.com/africanwealthclub-oss/kyekye-logistics
- Vercel: https://kyekye-logistics-dave-da3c.vercel.app (project
  prj_Qgu1EEyUMGcTd2dYPhGoQmFFBtbr, team Dave)
- If a GitHub push fails with 403 "Resource not accessible by integration",
  the repo still needs selecting in the GitHub App installation
  (https://github.com/apps/meta-muse-ai/installations/new) — redeploy to
  Vercel anyway and report the push as blocked.
