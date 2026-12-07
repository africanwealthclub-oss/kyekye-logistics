# Kyekye Logistics — Design Plan v2 (senior-uiux-designer §2)

Rebuilt from scratch 7 Dec 2026 per `~/workspace/user/files/Demo_Rebuild_Plan.txt`.
The FigCraft v2 file (`design/kyekye-logistics-v2.figcraft`) is the visual
record of this plan; `design/tokens-v2.tailwind.css` is its token export and
`design/hero-code.tailwind.tsx` its hero component code. The old design file
(`kyekye-logistics.figcraft`) was REJECTED and is archived in
`~/workspace/design-archive-2026-12-07/` — do not build on it.

## Discovery (inferred from the brief)

- **Business:** fictional Ghanaian logistics / transport company — road, air and
  ocean freight, rail freight, warehousing, last-mile delivery, supply chain
  management, customs clearance.
- **Primary goal:** get a quote / book a shipment; second: track a shipment.
- **Audience:** Ghanaian SMEs and market traders on mid-range Android phones,
  plus importers clearing at Tema port. Trust concerns: "will my goods arrive,
  and can I see where they are?"
- **Brand:** bold, industrial, trustworthy. Navy + orange (premium logistics
  reference: the ShipNova pin — dark blue/orange, tracking box, service cards).
- **Content available:** real Pexels photos (verified 200, content-checked);
  sample shipments, routes and GH₵ rates invented for the demo and labelled SAMPLE.

## Color (FigCraft collection "Kyekye", Light)

Navy #0B2545 (base/hero/buttons) · Navy-deep #081A33 (header/footer) ·
Navy-soft #14365E · Orange #F97316 (accent, large text on navy, fills) ·
Accent-deep #EA580C · Mist #F2F5F8 (section bg) · Ink #101828 ·
Muted #5B6B7C · Success #15803D · Gold #E9B44C (badges only) ·
WhatsApp green #25D366 (WhatsApp actions only).
Small orange text on white uses #B45309 so it passes WCAG AA 4.5:1
(white on #F97316 is only ~3:1 — never body text on orange).

## Type

Barlow Condensed 600/700/800 (display) + Barlow 400/500/600/700 (body).
Hero headline is fluid: `clamp(2.6rem, 1.6rem + 4.5vw, 3.75rem)`,
line-height 1.05. Body 16–18px, line-height 1.5–1.7.
(FigCraft's built-in fonts don't include Barlow; fontFamily names are set on
the text layers anyway and the website renders the real Google Fonts.)

## Layout

12-column, max 1280px (max-w-7xl), mobile-first at 360px. Hero: full-bleed
truck photo under a navy gradient, left-aligned headline, tracking box card
overlapping the hero base. Sections vary in density: white → mist → navy
stats band → white, so no two adjacent sections read the same.

## Signature element

The working tracking box in the hero — the single most recognisable logistics
element — plus the instant GH₵ quote calculator in the popup modal.
One orchestrated moment per page: the hero entrance stagger.

## Principles

1. Everything a real shipper needs is on the first screen: track, quote, call.
2. Real transit-time language ("Next possible business day", "18–32 days via
   Tema port") and named coverage (Accra, Kumasi, Takoradi, Tema Port, Tamale).
3. Sample figures are labelled SAMPLE; nothing pretends to be audited.
4. Motion is CSS-only (transform/opacity), one hero moment, reduced-motion safe.

## v2 changes vs the first build

- Fonts: Archivo + Inter → Barlow Condensed + Barlow.
- Fleet long-haul card: own photo 5410923 (old build reused hero 2199293).
- Services grid: the plan's six — Road, Air, Ocean/Sea, Rail, Warehousing,
  Last-Mile. Supply Chain Management + Customs Clearance called out under
  the grid and in the footer.
- Quote modal: full focus trap + focus return; payment is a real choice
  (MTN MoMo / bank transfer / pay on pickup).
- Login-gate views (/admin, /customer): skip link + <main> landmark added.
- Utility bar: location selector added. Footer: Follow Us row added.
- /sitemap and /sitemap.xml both return 200 (route + sitemap.ts).

## Skills applied (what each one changed)

See `design/SKILLS_LOG.md` for the full per-skill log (96 applicable read
and applied, 13 logged not applicable). Headlines:
- **preview-demo-pipeline** — FigCraft-first flow, 3 links, modal booking,
  SAMPLE marking, no Nosyra prices, GH₵ pricing, Pexels-only photos.
- **figcraft** — 5 frames (Home Hero, Services, Fleet & Coverage, Tracking,
  Admin Dashboard), "Kyekye" variable collection Light, screenshots reviewed,
  Tailwind tokens + hero code exported and used in `globals.css`.
- **web-design-engineer** — design read + critique before reporting; hero is
  photo-first with a real truck image, not an illustration.
- **tailwind-design-system** — Tailwind v4 `@theme` tokens; components use
  semantic utilities only (grep-verified: no hard-coded hex in components).
- **muapi-ui-design** — Atomic structure (atoms: buttons/inputs/chips →
  organisms: header/hero/dashboard); F-pattern for the tracking/tables,
  Z-pattern for the landing; 8pt grid; WCAG contrast palette.
- **build-dashboard** — admin KPI cards (label/value/delta) + weekly bar chart
  + filterable shipments table + CSV export.
- **senior-uiux-designer** — this plan; fluid hero type; WhatsApp sticky CTA
  (Ghana market §9); SEO (OG, canonical, JSON-LD, sitemap, robots, llms.txt);
  one h1 per page.
- **design-system-tokens** — primitive → semantic → component token layers;
  radius scale, z-index layers, motion durations; WhatsApp green tokenised.
- **dashboard-admin-ui** — operational dashboard family; one verdict per
  screen; tabular numerals; status chips carry text labels, never hue alone;
  empty/no-results states.
- **data-visualization** — chart title states the takeaway ("Friday is the
  peak day"); bars start at zero; "view as table" fallback; `en-GH` GH₵
  formatting; comparison deltas on every KPI.
- **fullstack-architecture** — Next.js App Router + TypeScript; typed
  `Shipment`/`Booking` models; bookings in localStorage as the demo store;
  README + deploy notes; no secrets in the bundle.
- **auth-rbac-security** — demo login is explicitly demo-only (creds shown on
  the page); generic login error; security headers in `next.config.mjs`;
  documented limitation: real auth must be server-side before production.
- **motion-interaction / frontend-motion-wizard / gsap-scroll-animations** —
  motion budget 1/3, CSS-only: hero stagger + IntersectionObserver reveals;
  GSAP deliberately NOT shipped for one fade (skill's own rule); progress bar
  animates `transform: scaleX`, never layout width; reduced-motion respected.
- **cinematic-4k-landing-page** — conversion structure (hero → trust →
  services → proof → final CTA); hero entrance stagger; real photo hero with
  negative space for text; no AI-generated imagery.
- **premium-animated-website-that-doesn-t-look-ai-made** — quality bar set
  before coding (brief's DHL/FedEx/Maersk references); scroll QA done
  statically (no dead scroll: reveals fire via observer; reduced-motion shows
  all content; no horizontal overflow).
- **human-interface-mastery** — 8pt spatial meter; 44px+ touch targets;
  spring easing `cubic-bezier(0.22, 1, 0.36, 1)`; 5 interactive states on
  buttons; copy deslopped (no "seamless/unlock/elevate").
- **perfect-ui** — vibe lock (navy/orange industrial); no emoji; no gradients
  as imagery; honest-copy rule: sample stats labelled SAMPLE; custom SVG logo
  mark (Lucide used for UI icons only — a documented deviation: the skill
  bans icon libraries, but the pipeline's demos standardise on Lucide for UI
  icons and the logo itself is a custom SVG).
- **web-design-reviewer + accessibility-auditor** — pre-delivery gate, see
  `design/GATE_NOTES.md` (same folder) for the checklist results.

## QA notes

- `npm run build` passes; `/`, `/admin`, `/customer`, `/sitemap`,
  `/sitemap.xml`, `/robots.txt` return 200 locally; live verification
  pending (see GATE_NOTES.md).
- Live-browser visual check (360/768/1440, reduced motion, keyboard walk) is
  still owed — subagents cannot drive a browser; the parent agent should run
  it before the user shares the link widely.
- Two candidate port photos were rejected for visible MSC / UASC carrier
  branding (906982, 1095814) and are not used anywhere in the code.
