# Default FAQ implementation prompt

- **Section ID:** `faq-default`
- **Revision:** `1.5`
- **Companion plan:** [`plan.md`](plan.md)

## Preflight

1. Confirm this file and `plan.md` use the same Section ID and Revision.
2. Read `plan.md` and `docs/design-system/design.md` before editing code.
3. Use the cited Kelo reference only for the documented disclosure mechanic; do not copy its image, glass treatment, copy, or styling.

## Implement

Build the configurable FAQ section described in `plan.md`.

- Keep the component and local CSS in this folder.
- Require title and a non-empty item list; keep open-item state internal.
- Treat eyebrow and subtitle as optional and render each only when supplied. Declare the spacing above the title on the eyebrow-to-title pair so an omitted eyebrow leaves no residual margin.
- Use the approved Marketing FAQ pattern: flat configurable parchment/ivory surface (default parchment), typography, divider, Lucide Plus, native semantic controls, and motion behavior. Left-align the one-column introduction and constrain both it and the left-aligned accordion to 624px so they share a left edge (revision 1.0); the desktop split keeps the left-aligned introduction.
- Preserve newline characters in answer strings as visible line breaks. Render only Markdown-style links with root-relative, HTTPS, or `mailto:` destinations, opening root-relative links in the current tab; keep answers otherwise plain text and do not add general rich-answer formatting.
- Accept the optional runtime `onInteraction` hook passed through `ProductPage`. Emit `{ sectionId, interaction: 'item_opened', itemId }` only when a closed item opens; do not emit on initial render or close, and do not include question or answer copy. Keep this callback out of page config.
- Do not add a CTA, search, categories, assets, rich-answer formatting, variants, or dependencies.
- Add only non-production sample content to the JustEjari preview for responsive visual verification.

## Verify and synchronize

1. Run lint and build checks.
2. Inspect `/gallery/faq-default` at 375px, 430px, 768px, 1024px, and 1440px.
3. Verify exclusive expansion, Plus rotation, keyboard behavior, focus visibility, 44px targets, reduced motion, and one interaction callback per item opening.
4. Update this file and `plan.md` together, incrementing Revision if implementation changes a decision.

Revision 1.1: desktop columns `minmax(0, 1fr) minmax(0, 2fr)`; drop the fixed 280–400px intro track and `space-between`.

## Revision 1.2 — Scroll behavior

Follow Studio's sticky side introduction with the Just accordion on the right.
At 1024px and wider and 480px or taller, align the introduction to the start
of its grid cell and hold it 112px below the viewport top until the last row
passes. Skip the section entrance in this mode. Keep shorter windows in flow
and retain the stacked layout below 1024px. Verify opening and closing items,
keyboard focus, header clearance and release at the last divider.

Revision 1.3 supersedes earlier motion guidance. Add fine-pointer icon feedback and a short answer rise synchronized with the disclosure. Keep the existing focus and button semantics. Check mobile, tablet, desktop and immediate final states with reduced motion.

Revision 1.4 — Keep the answer mounted and inert while collapsed. Tab skips closed links and reaches open links. Retain the labelled region, native trigger and disclosure motion. Underline answer links in body text colour.

Revision 1.5 — Use normal same-tab anchors for site paths. Keep the existing new-tab
and noreferrer behavior for external destinations. Verify native Back navigation,
modifier clicks and the collapsed panel keyboard behavior.
