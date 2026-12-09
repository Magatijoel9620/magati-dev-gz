# HEMPON.DEV — Phase 3 & 4 Implementation

**Scope:** Individual Project Experiences and Live Products & Applications  
**Source baseline:** `portfolio_uplift.zip` + applied Phase 1–2 patch  
**Reference:** AVARA UI component archive supplied 5 December 2026  
**Status:** Source implementation prepared; full project validation remains pending in the user's local environment.

---

## Phase 3 — Individual Project Experiences

### Project hero and storytelling
- Reworked the dynamic `/projects/[slug]` experience into a stronger editorial case-study layout.
- Promoted the project title, classification, summary and cover image.
- Organised the detail content into project context, implementation focus and a project record.
- Kept evidence notes grounded in the existing `evidenceNote` data; no metrics or outcomes were invented.
- Preserved the existing dynamic route and all project slugs.

### Screenshot gallery alternatives
The shared `ScreenshotGallery` now supports three presentation modes:
- `masonry` — used on project detail pages.
- `carousel` — used on individual product pages.
- `grid` — remains available as another option.

The existing accessible full-screen gallery remains: Escape to close, arrow-key navigation, focus handling, thumbnail selection and focus restoration. The new carousel controls respect reduced-motion preferences.

### Metadata, evidence and connections
- Project classification and normalized archive category are visible in the project record.
- Technology and implementation tags are grouped into a dedicated section.
- Existing evidence notes are presented separately from project claims.
- Live links and internal experience links are retained.
- Project pages connect to the matching product page and user guide when a registered app exists.

### Video walkthrough support
- Added a shared `VideoShowcase` component using privacy-enhanced YouTube embeds (`youtube-nocookie.com`).
- Farmora project page uses the supplied Farmora introduction video.
- Hempon Group website project page uses the supplied Hempon Group introduction video.
- Product-linked project pages without a published video show a clearly labelled replacement placeholder.

## Phase 4 — Live Products and Applications

### Homepage product showcase
- Refined the existing six-product showcase.
- Added explicit availability labels and release information where present in the existing registry.
- Added an intro-video indicator where a published video exists.
- Improved the paths to product pages, user guides, downloads and live web experiences.

### `/apps` archive
- Rebuilt the archive as responsive product cards with larger product previews.
- Added availability labels, release versions, platform information and clearer actions.
- Distinguished downloadable apps, live web apps and the CivicForge design demo.
- Added direct discovery paths to user guides, downloads, live experiences and related project stories.

### Product pages and screenshots
- Reworked individual product pages with clearer hero content and release/availability information.
- Product screenshots are sourced from each app's existing related project record.
- Added a horizontally scrollable carousel gallery with accessible full-screen viewing.
- Added direct paths to the guide, download page, live experience and related project.

### Product and guide videos
- Farmora's supplied introduction video is embedded on its product page and guide page.
- All other product pages and user guide pages receive a clearly labelled video placeholder.
- The shared video component is data-driven: future YouTube uploads can be connected by adding the video ID to the app registry.
- Existing user-guide routes continue using the same `AppGuidePage` component, including the legacy `/app_3/...` aliases.

### Download and guide discovery
- Product pages now give user guides and download routes distinct, visible destinations.
- The `/apps` archive exposes guide and download/live links directly on each product card.
- Existing download routes and APIs were not changed.

## Numbering correction

Removed artificial sequence labels from:
- Capability Bento cards.
- Project archive cards.

Actual collection counts remain where they provide useful context; project cards no longer display decorative ordinal numbers.

## AVARA reference decisions

The supplied AVARA archive includes references for Video Player, Carousel and Masonry Grid. The implementation uses the concepts, not copied registry components:
- Gallery carousel uses native horizontal scrolling and scroll snap.
- Project masonry uses the existing CSS/Tailwind approach.
- Video embeds use a small shared component and privacy-enhanced YouTube iframe.

The AVARA video-player example requires adding a shadcn registry block. The supplied archive does not include the actual component source or all dependency setup. No shadcn registry installation, GSAP, Lucide or other dependency was added for this phase.

## Files changed

### Modified
- `src/app/apps/page.tsx`
- `src/app/globals.css`
- `src/app/projects/[slug]/page.tsx`
- `src/components/AppGuidePage.tsx`
- `src/components/AppPage.tsx`
- `src/components/AppShowcase.tsx`
- `src/components/ContentSections.tsx`
- `src/components/ProjectArchive.tsx`
- `src/components/ScreenshotGallery.tsx`
- `src/lib/apps.ts`
- `src/lib/data.ts`

### Added
- `src/components/VideoShowcase.tsx`

## Validation performed

### Passed
- TypeScript parser/syntax validation for every changed TypeScript/TSX file.
- 27 project records inspected; all slugs remain unique.
- All app-to-project connections resolve to an existing project record.
- All app guide routes exist.
- All six app cover images exist in `public/`.
- All project cover and screenshot assets referenced by the project registry exist in `public/`.
- Farmora and Hempon Group video IDs match the two supplied YouTube links.
- No artificial archive/capability card numbering remains.
- No package dependencies or route definitions were added or removed.

### Pending
The uploaded source archive does not include `node_modules`, and this execution environment has no installed project dependencies. A full ESLint run, semantic TypeScript check and Next.js production build therefore have not been claimed as passing.

Run locally from the project root:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

### Visual review checklist
- Project detail pages at 375px, tablet and desktop widths.
- Project masonry: image spacing, column balance and full-screen gallery.
- Product carousel: touch scrolling, arrow controls and full-screen gallery.
- Farmora video playback on product, guide and project pages.
- Hempon Group video playback on its project page.
- Video placeholders on all remaining app and guide pages.
- `/apps` card actions and availability labels.
- Homepage product showcase at mobile and desktop widths.
- Keyboard focus, Escape handling and reduced-motion mode.

## Scope protection
- No project slug or detail route was intentionally changed.
- No product download API or distribution route was modified.
- No authentication, backend, analytics or business logic was changed.
- No production deployment or Git push was performed.
- The user's separate `next-env.d.ts` working-tree change is not included.
