# Video Resource Separation

Application videos have two distinct roles and must not be interchanged:

- `introVideoId`: product/project introduction, rendered on the product page and reflected by the product archive's Intro video label.
- `guideVideoId`: practical user-guide walkthrough, rendered only on the matching `/user-guide` page.

Current application records:

| App | Product introduction | User-guide walkthrough |
|---|---|---|
| Farmora | `SiKJtO9A1YQ` (existing source value) | `a8NmxEyLq6s` |
| Landlord Ledger | Not yet supplied | `pGEMbx726WE` |

Guide walkthrough URLs and PDF guide URLs are sourced from the in-project conversation “Upload guide videos”. The two YouTube IDs above are guide videos. Do not use them as product introductions.

Project case-study records in `src/lib/data.ts` retain their separate `walkthroughVideoId` / `walkthroughTitle` fields for project introduction media.
