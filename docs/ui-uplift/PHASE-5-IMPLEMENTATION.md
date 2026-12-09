# Phase 5 — Posts and Insights

## Scope delivered

Phase 5 improves the existing editorial routes and content model without replacing the current post registry or changing any article URLs.

### Homepage editorial section

- Added a featured editorial section to the homepage after the trust signals.
- Uses the three most recently dated articles from the existing `posts` registry.
- Presents one lead story and two supporting stories, with links to the existing article routes.
- Includes category, publication date and estimated reading time.

### Article archive

- Reworked `/posts` into an editorial archive with a clearer page introduction.
- Added explicit categories to all 20 existing post records:
  - Product development
  - Web & digital
  - Engineering & systems
  - Automation & AI
- Added category filters, text search, live result count, clear filters and an empty state.
- Kept every existing article slug and route intact.
- Added canonical and Open Graph metadata.

### Individual article reading experience

- Improved article metadata hierarchy with category, publication date and estimated reading time.
- Retained the existing author and cover-image content.
- Added newer/older article navigation based on publication date.
- Added related articles from the same category.
- Extended the existing lightweight Markdown renderer to support fenced code blocks and Markdown tables in addition to headings, lists, quotes, inline emphasis, inline code and links.
- Added article-level canonical and Open Graph metadata.

### Shared helpers and accessibility

- Added `src/lib/posts.ts` for reading-time estimates, summary projection, date formatting and chronological sorting.
- The archive sends only card-summary data to the client component rather than the full article bodies.
- Category controls expose their active state with `aria-pressed`.
- Search results announce their count with `aria-live`.
- Interactive links retain visible keyboard focus treatment.
- Reduced-motion preferences disable editorial image/card transitions.
- No new dependencies were added.

## Files changed

- `src/app/page.tsx`
- `src/app/globals.css`
- `src/app/posts/page.tsx`
- `src/app/posts/[slug]/page.tsx`
- `src/components/EditorialSection.tsx` (new)
- `src/components/PostArchive.tsx` (new)
- `src/lib/data.ts`
- `src/lib/posts.ts` (new)

## Preserved

- All 20 existing post slugs.
- Existing post content, dates, authors, cover images and URLs.
- Existing Next.js App Router structure.
- Existing design tokens and dark/lime visual identity.
- Existing navigation and sitemap entries.

## Validation performed in the preparation environment

- TypeScript/TSX transpilation syntax checks passed for all seven changed application/data files.
- Confirmed 20 post records, 20 category assignments and 20 unique slugs.
- Confirmed every article cover image referenced by the post registry exists in `public/`.
- Confirmed no package or dependency changes.
- Full ESLint, semantic TypeScript checking and `next build` were not run because the extracted source has no `node_modules` directory.

## Local validation

Run from the project root after applying the patch:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Then review `/`, `/posts`, and several article routes at phone, tablet and desktop widths. Test category filters, search, empty state, article navigation, related links and keyboard focus.

No Git commit, push, merge or deployment was performed.
