# Kyekye Logistics — QA Gate Notes v2 (web-design-reviewer + accessibility-auditor)

Run 7 Dec 2026 after the v2 rebuild. Live-browser visual check (360/768/1440,
reduced motion, keyboard walk, VoiceOver spot-check) is still owed — subagents
cannot drive a browser; the parent agent should run it before wide sharing.
Full gate notes: `design/GATE_NOTES.md`.

## web-design-reviewer (static + local render)

- [x] `npm run build` passes (Next 14.2.35, 6 routes, First Load JS 123 kB home).
- [x] `/`, `/admin`, `/customer`, `/sitemap`, `/sitemap.xml`, `/robots.txt` all 200 locally (production server, port 3100).
- [x] FigCraft v2 screenshots viewed: 5 frames, real photos in every slot, no
      clipped text after one fix (Tracking SMS line moved up, re-exported,
      re-viewed). Reads like the ShipNova pin.
- [x] Fonts: built CSS contains "Barlow Condensed" (9 Barlow mentions), zero
      "Archivo" — the old fonts are gone.
- [x] Fleet: 4 different photos (2199293 / 5410923 / 6169668 / 2226458).
- [x] Services grid is the plan's six, incl. Rail Freight; Supply Chain +
      Customs Clearance called out under the grid and in the footer.
- [x] Repo greps: zero Archivo / lorem / rejected photo IDs
      (906982, 1095814, 331990, 5530526, 2577009, 1267338); zero Nosyra prices.
- [x] All 9 plan photos verified HTTP 200 on 7 Dec 2026; 5410923 downloaded
      locally to `photos/5410923.jpg`.
- [ ] Live-browser visual check + 360px phone viewport (owed).

## accessibility-auditor (code + served HTML)

- [x] 1× h1 per page; all images have alt; all inputs labelled; icon-only
      buttons have aria-labels.
- [x] FOLLOW-UP 1 CLOSED: full modal focus trap + focus return
      (triggerRef + focusableIn + onCloseRef in QuoteModal.tsx; step-change
      focus moves to the step heading).
- [x] FOLLOW-UP 2 CLOSED: skip link + <main> on the /admin and /customer
      login-gate views — verified in served HTML ("Skip to sign in").
- [x] Contrast: #B45309 small orange text on white (AA 4.5:1); white on
      #F97316 never body text; status chips carry text labels.
- [x] Reduced motion collapses all animation; content visible without JS.
- [ ] Live keyboard walk + screen-reader spot-check (owed).

## Build failure log (debugging-and-error-recovery)

- First `npm run build` failed: `Cannot find module './image.png'` from
  globals.css. Cause: Tailwind v4 scanned `design/hero-code.tailwind.tsx`
  and css-loader tried to resolve the FigCraft export's placeholder
  `url(image.png)`. Minimal fix: replaced it with the real Pexels hero URL
  in that export file. Rebuild passed (8/8 static pages).
