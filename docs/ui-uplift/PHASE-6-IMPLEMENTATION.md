# Phase 6 — Services, About and Contact

## Scope

This phase refines the service discovery experience, capability presentation, About page storytelling and Contact page enquiry flow. It is built on the existing Next.js, React and Tailwind stack and introduces no new dependencies.

## Implementation

### Services and capability presentation

- Added `src/components/ServiceCapabilityStack.tsx` as a shared, data-driven capability presentation.
- Reuses the six existing records in `src/lib/services.ts`; service names, descriptions, outcomes and detail routes remain the source of truth.
- Desktop uses a CSS sticky-card scroll stack inspired by the AVARA scroll-stack references.
- Mobile uses native `<details>` / `<summary>` accordion rows, avoiding a custom gesture or animation dependency and preserving keyboard operation.
- The same component is used on the homepage through `ServiceDiscovery` and on `/services`.
- Service links continue to use the existing `/services/[slug]` routes.
- Service page metadata now includes canonical and Open Graph information; primary enquiry links lead to `/contact`.

### About

- Added page-specific title, description, canonical URL and Open Graph metadata.
- Refined the story section with a short connective statement grounded in the existing biography: understanding the operating context, making the experience clear and building maintainable foundations.
- Improved the visual hierarchy of the focus-area cards without adding unverified credentials, timelines or claims.
- Added the shared site footer for consistent navigation and contact access.

### Contact

- Clarified that an initial enquiry does not require a complete specification, budget or technical plan.
- Improved the contact-channel note without inventing a phone or WhatsApp number.
- Added the shared site footer.
- Preserved the existing enquiry API route, payload field names, client-side validation, honeypot field, sending/success/error states, reset behaviour and privacy note.
- Grouped form fields semantically into personal details and project context.

## Accessibility and responsive behaviour

- Desktop sticky presentation is replaced by a native accordion at mobile widths.
- Accordion controls remain native keyboard-operable disclosure elements.
- Focus-visible styling is provided for accordion summaries.
- Reduced-motion preference is respected for the accordion icon transition.
- Existing form labels, required constraints, live status announcement and honeypot behaviour are retained.

## Files changed

- `src/app/about/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/services/page.tsx`
- `src/app/globals.css`
- `src/components/LeadEnquiryForm.tsx`
- `src/components/ServiceCapabilityStack.tsx` (new)
- `src/components/ServiceDiscovery.tsx`

## Validation

- TypeScript/TSX syntax transpilation passed for all six changed application/component files.
- Confirmed the capability component is used on both the homepage and Services page.
- Confirmed the enquiry form still posts to `/api/enquiry` and retains its honeypot and success reset path.
- Full ESLint, semantic TypeScript checking and Next.js production build were not run in this extracted source environment because project dependencies are not installed.

Run locally after applying the patch:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Apply order

Apply this patch **after Phase 5**. It includes the Phase 6 additions to `globals.css`; keep the Phase 5 patch in place first so the editorial styles and Phase 6 styles are both present.

No commit, push, merge or deployment has been performed.
