# Kyekye Logistics v2 — Gate Notes (7 Dec 2026)

Gates run by the rebuild worker (no live browser available in this subagent).
Live-browser checks are OWED — see "Still owed" at the end.

## FigCraft design gate (web-design-reviewer)

- File: `design/kyekye-logistics-v2.figcraft` — 5 top-level frames, 199 nodes,
  12 variables ("Kyekye" collection, Light), 7 images placed from local files.
  `figcraft-cli info` confirms the file opens cleanly.
- Frames (all exported to `design/exports-v2/*.png` and VIEWED):
  - Home — Hero: real truck photo full-bleed, headline "Ghana moves on
    Kyekye." fully visible, tracking box in the hero. PASS.
  - Services: real container-terminal banner (1427107), 6 service cards
    (Road, Air, Ocean/Sea, Rail, Warehousing, Last-Mile). PASS.
  - Fleet & Coverage: 4 fleet cards with 4 DIFFERENT photos (2199293,
    5410923, 6169668, 2226458) + warehouse-hall coverage image (236705).
    PASS — the old 2199293 reuse is gone.
  - Tracking: KYK-GH-784512 timeline, progress bar, checkpoints. One defect
    found and FIXED: the SMS note was clipped by the card edge; moved up
    (y 852 → 828) and re-exported/re-viewed. PASS after fix.
  - Admin Dashboard: KPI cards, weekly bar chart (Friday peak, orange),
    shipments table, CSV export button, photo-led CTA banner (3057960). PASS.
- No clipped or overflowing text in any frame after the fix. Reads like the
  ShipNova pin (dark navy + orange, tracking box as the signature control).
- Fonts in FigCraft: Barlow Condensed / Barlow set as fontFamily on text
  layers; they render in a fallback in FigCraft (not installed — expected
  per the plan; the website renders the real Google Fonts).
- Tokens exported: `design/tokens-v2.tailwind.css` (Tailwind @theme).
- Hero component code exported: `design/hero-code.tailwind.tsx`
  (inspect.code, language tailwind).

## Accessibility gate (accessibility-auditor + web-accessibility)

Checked in code (no live browser in this subagent — keyboard walk owed):
- 1× h1 per page (homepage hero, admin "Good morning, Operations" /
  "Staff sign in", customer "Welcome back, Adwoa" / "Customer sign in").
- All images have alt text (decorative hero/CTA images alt="").
- All form inputs labelled; icon-only buttons have aria-labels.
- Modal: role="dialog" aria-modal, labelled by the step heading, closes on
  Esc / backdrop click / visible close button, full-screen sheet on mobile.
- FOLLOW-UP 1 — full modal focus trap + focus return: CLOSED. QuoteModal
  now traps Tab/Shift+Tab inside the dialog (focusableIn helper), focuses
  the first control on open, moves focus to the step heading on step change,
  and returns focus to the opener on close (triggerRef). Verified in code
  (9 references to triggerRef/focusableIn/onCloseRef); live keyboard walk
  still owed.
- FOLLOW-UP 2 — skip link on login-gate views: CLOSED. /admin and /customer
  login views now render a skip link ("Skip to sign in") + <main id="main">.
  Verified live in the served HTML (curl /admin and /customer both return
  the skip link). Homepage/admin/customer authed views already had one.
- Contrast: small orange text on white uses #B45309 (passes AA 4.5:1);
  white on #F97316 is never body text. Status chips carry text labels,
  never hue alone. Focus indicator: 3px accent outline.
- Reduced motion: all animation collapses to 0.01ms; reveal classes show
  content without JS.
- Progress bar animates transform scaleX only, never layout width.

## Build + routes (verification-before-completion)

- `npm install` + `npm run build` PASS (8/8 static pages). One build
  failure on the first attempt, diagnosed and fixed: Tailwind v4 scanned
  `design/hero-code.tailwind.tsx` and css-loader tried to resolve the
  FigCraft export's placeholder `url(image.png)` — minimal fix was
  replacing it with the real Pexels hero URL in that export file; rebuild
  passed. (debugging-and-error-recovery: cause named, minimal fix, confirmed
  by a passing rebuild.)
- Production server (`npm run start`, port 3100), all 200:
  `/` (88,448 B), `/admin`, `/customer`, `/sitemap`, `/sitemap.xml`,
  `/robots.txt`.
- Built CSS contains "Barlow Condensed" (9 Barlow mentions) and ZERO
  "Archivo" — the old fonts are gone.
- Served HTML checks: homepage contains KYK-GH-784512, "Ghana moves",
  "Rail Freight"; /admin and /customer contain the demo login
  (demo@kyekye-logistics.com) and the "Skip to sign in" link; "SAMPLE DEMO"
  marking present on the homepage.
- Repo greps (app/, components/, lib/): zero matches for Archivo, lorem,
  rejected photo IDs 906982/1095814/331990/5530526/2577009/1267338; zero
  Nosyra prices. Fleet photos in lib/data.ts are 4 different IDs
  (2199293 / 5410923 / 6169668 / 2226458). Shipment/booking data is
  byte-identical to the previous build except the plan-mandated fleet
  photo fix (long-haul 2199293 → 5410923).

## Still owed (live browser — parent to arrange)

- Tracking box with KYK-GH-784512 end-to-end (enter number → timeline).
- Get-a-Quote modal end-to-end: quote → book → pay → tracking number issued;
  bookings appear in /customer and /admin.
- Admin login (demo@kyekye-logistics.com / demo123) + dashboard + CSV export.
- Customer shipments page after login.
- Keyboard walk: modal Tab trap + focus return, skip links.
- Real-phone viewport check (360px).
- Live URL: https://kyekye-logistics-dave-da3c.vercel.app
