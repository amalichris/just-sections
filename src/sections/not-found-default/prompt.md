# Not found implementation prompt

- **Section ID:** `not-found-default`
- **Revision:** `1.1`
- **Companion plan:** [`plan.md`](plan.md)

## Preflight

1. Confirm this file and `plan.md` use the same Section ID and Revision.
2. Read `plan.md` and `just-design-system/surfaces/web.md` §9 "Painted banner".

## Implement

Build `NotFoundDefault.jsx` and `.css` as the plan describes, using `../painted-banner/PaintedBanner`
for the banner. No new dependencies.

## Verify and synchronize

`npm run lint`, `npm run build`, and the gallery fixtures at 375, 768 and 1440.

## Revision 1.1 — Scroll behavior

Use the shared painted banner on legal and 404 pages. Follow the Chris Eder
article header's native depth effect. Translate only the clipped image from zero
to 16% down over the first banner height of page scroll. Keep the fade and text
in normal flow and preserve the configured crop. Verify reverse scrolling, a
static image with reduced motion or unsupported timelines, and no animation
when the image is absent.
