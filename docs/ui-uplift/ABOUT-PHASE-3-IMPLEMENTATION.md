# About Uplift — Phase 3: Storytelling Reveals

## Objective

Introduce a coherent scroll-reveal language that helps visitors follow the About page narrative without turning the page into a motion demo.

## Implementation

- Added `AboutScrollReveals`, a small client-side GSAP/ScrollTrigger wrapper.
- Story, work-ring, focus areas, principles, skills and closing invitation enter as section-level moments.
- Explicitly marked section content uses restrained staggered reveals; sections without child groups use one grouped reveal.
- Each reveal runs once when the section enters the viewport.
- The existing About hero entrance remains independent and unchanged.
- The Skills marquee continues its own continuous motion; individual technology items are not separately animated.
- No copy, project data, routes, contact destinations or form behaviour changed.

## Motion decisions

- Short vertical travel and opacity reveal.
- `power2.out` easing and compact stagger timing.
- Trigger starts near the lower portion of the viewport to avoid revealing content too early.
- `prefers-reduced-motion: reduce` bypasses the animation and keeps all content visible.
- GSAP context and matchMedia cleanup revert animations and ScrollTriggers on unmount.

## Files changed

- `src/components/AboutScrollReveals.tsx` (new)
- `src/app/about/page.tsx`
- `src/app/globals.css`
- `docs/ui-uplift/ABOUT-PHASE-3-IMPLEMENTATION.md`
- `docs/ui-uplift/PHASE-6-RECONCILIATION.md`

## Validation

Source-level checks confirm the wrapper is connected, the intended About sections carry reveal markers, the Skills marquee is not animated item-by-item, and reduced-motion styles are present.

Run lint, `npx tsc --noEmit`, production build and browser QA in the actual working repository. In particular, inspect initial visibility, scroll entry, route navigation/unmount cleanup, and reduced-motion behaviour at mobile and desktop widths.
