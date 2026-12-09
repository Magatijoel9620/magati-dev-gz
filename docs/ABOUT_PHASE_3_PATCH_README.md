# About Phase 3 patch — Storytelling reveals

## Apply order

Apply this overlay **after** `portfolio_about_phase1-2_icon-marquee-editorial-hero_patch.zip` has been applied. It is based on the Phase 1–2 integrated About source snapshot.

## Included files

- `src/components/AboutScrollReveals.tsx` — new About-only GSAP/ScrollTrigger reveal wrapper.
- `src/app/about/page.tsx` — marks the intended About storytelling sections and content groups.
- `src/app/globals.css` — reduced-motion visibility safeguard.
- `docs/ui-uplift/ABOUT-PHASE-3-IMPLEMENTATION.md` — Phase 3 implementation record.
- `docs/ui-uplift/PHASE-6-RECONCILIATION.md` — updated reconciliation notes.

## Validation performed for this patch

- TSX syntax parsing passed for the updated About page and new component.
- Source assertions passed for wrapper integration, reveal markers, reduced-motion support and cleanup.
- No package dependency was added; GSAP and its ScrollTrigger plugin are already used by the project.

## Still required in the actual repository

Run lint, `npx tsc --noEmit`, and the production build. Then inspect scroll entry and cleanup on desktop/mobile, and test with reduced motion enabled. No Git operation or deployment is included.
