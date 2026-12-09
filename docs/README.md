# Projects desktop navigation patch

## Baseline
Built against the uploaded `portfolio_uplift-current2.0.zip` source.

## Change
- Adds **Projects** to the desktop navigation in `src/components/SiteNav.tsx`.
- Places it immediately after **Work** and before **Insights**.
- Uses the existing `/projects` route already present in the mobile navigation.
- Shows the link at the desktop navigation breakpoint (`lg` and above).
- Leaves the mobile menu, route destinations, CTA, and other navigation behavior unchanged.

## Apply
Replace `src/components/SiteNav.tsx` in the current working source with the file in this patch.

## Validation
This is a focused source patch. Run the project's lint, TypeScript/build checks and verify the header at desktop widths after applying.
