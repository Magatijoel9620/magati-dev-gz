# HEMPON.DEV — About Phase 3 repair + Phase 4 handoff

## Apply this patch

Extract from the repository root and allow the two source files to merge at their existing paths.

Included source changes:
- `src/components/SkillsExpertise.tsx`
- `src/app/globals.css`

The patch preserves the Phase 1–2 skill groups, labels, icon paths, marquee direction, duplicate track, pause interaction, and responsive/reduced-motion behaviour. It makes the SVG presentation explicit (`unoptimized`, full opacity, no filter/blend treatment) and gives the black Next.js mark a light circular backing so it remains visible on the dark surface.

## Phase 3

The Phase 3 About scroll-reveal wrapper and page integration are intentionally not overwritten by this repair. Keep the existing `AboutScrollReveals.tsx` and the current `/about` page. This avoids rolling the page back to the Phase 1–2 version.

## Phase 4

The source snapshot used for this combined patch already contains the Phase 3–4 project/product implementation. The accompanying `PHASE-3-4-IMPLEMENTATION.md` records that scope and validation checklist. The older standalone `portfolio_uplift-phase-3-4-patch.zip` should not be blindly re-applied over this newer snapshot: several of its files are older than the current source and would roll back later refinements.

## Verify locally

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Then visually inspect the About skill marks at desktop and mobile widths, including the black Next.js mark, and verify scroll reveals with reduced motion enabled.

No commit, push, merge, or deployment is included.
