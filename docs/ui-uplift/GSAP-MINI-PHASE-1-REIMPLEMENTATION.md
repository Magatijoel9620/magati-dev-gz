# Mini-phase 1 — GSAP reimplementation

## Scope
Reimplemented the visual refinement interactions with GSAP 3.15.1 while retaining the existing portfolio structure, six featured public projects, archive filters, article content, service data, and enquiry behavior.

## GSAP integrations
- **Project coverflow:** GSAP-powered 3D card positioning, depth, opacity and eased transitions. Existing previous/next and direct-selection controls remain.
- **About work ring:** GSAP infinite 3D rotation with pause-on-hover/focus and `gsap.matchMedia()` handling for reduced motion.
- **Capability stack:** retained native sticky positioning and mobile `<details>` accordion; ScrollTrigger adds restrained scale, vertical and brightness choreography to desktop cards.
- **Project archive:** ScrollTrigger-triggered staggered reveals, re-run when filters/search change.
- **Insights archive:** ScrollTrigger-triggered editorial card reveals, re-run when filters/search change.
- **Contact:** ScrollTrigger reveal for the four existing project-process principles. Form/API behavior is unchanged.

## Dependencies
- Added `gsap` `^3.15.1` (stable release; not the 4.0 beta).
- No `@gsap/react` dependency; effects use `gsap.context()` / `gsap.matchMedia()` and clean up on unmount.
- Motion remains in place for unrelated component interactions.

## Accessibility and lifecycle
- Reduced-motion users do not receive scroll-reveal or continuous ring motion.
- Existing keyboard controls, links, filters, semantics and mobile accordion remain.
- GSAP contexts and match-media handlers are reverted during cleanup.
- GSAP is not applied to the enquiry form mechanics.

## Validation
- Static source and JSX/TSX syntax checks performed after patch generation.
- Full ESLint, semantic TypeScript check and Next.js production build must be run in the user's project after installing dependencies.
