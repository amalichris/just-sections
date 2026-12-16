# Pricing banner default implementation prompt

- **Section ID:** `pricing-banner-default`
- **Revision:** `0.10`
- **Companion plan:** [`plan.md`](plan.md)

## Preflight

1. Confirm this file and `plan.md` use the same Section ID and Revision. Stop if they differ.
2. Read `plan.md` and `docs/design-system/design.md` before editing code.
3. Read the cited inspiration materials only to understand the documented section-specific mechanics. Do not copy their visual system, copy, assets, or unrelated implementation.

## Implement

Build the centered, full-width Just acquisition banner exactly as described in `plan.md`.

- Keep the component and local styles in this folder.
- Require title and a labelled CTA link; default only the anchor ID to `pricing`.
- Treat eyebrow and subtitle as optional and render each only when supplied. Declare the spacing above the title on the eyebrow-to-title pair so an omitted eyebrow leaves no residual margin.
- Use the approved dark CTA Banner pattern and Sienna Brand Pill CTA; do not add billing controls, assets, or variants beyond `frame`.
- Apply the documented deeper-Sienna hover state while preserving focus and press behavior.
- Preserve normal anchor behavior, focus visibility, a 44px target, and reduced-motion handling.
- When `cta.badge` is supplied, render that image (44px height, auto width) in place of the label and strip the pill chrome — no background, border, or hover recoloring. Keep focusBlue outline and the 0.97 press scale.
- Accept `frame` (`band` default, `card`). With `card`, add a modifier class: the section becomes a parchment gutter with no block padding, and the content becomes the inset 24px-radius `darkSurface` card with a `ringWarm` Ring, sized and padded as `plan.md` specifies. Any other value renders the band.
- When `cta.target` is `_blank`, pass it through to the link and pair it with `rel="noreferrer noopener"`.

## Verify and synchronize

1. Run the relevant lint and build checks.
2. Inspect `/gallery/pricing-banner-default` at 375px, 430px, 768px, 1024px, and 1440px.
3. Check the plan's acceptance criteria.
4. If implementation changes a decision, update both `plan.md` and this file, then increment the shared Revision before completion.

## Editorial landing update

Add optional `offer` content with a required trial heading, trial description, price, unit and description, along with optional payment terms. In this presentation render the title and CTA on one side and the offer on the other. Stack on small screens. Keep previous card and band layouts when the offer is omitted.

Revision 0.9 supersedes earlier motion guidance. Ease warm charcoal into the dark surface on entry. Maintain text contrast and keep the CTA live. Check mobile, tablet, desktop and immediate final states with reduced motion.

Revision 0.10 — Use siennaSolid for solid primary button backgrounds, matching borders and rings, and the hover mix. Check ivory label contrast at rest and on hover. Keep all other accent colours unchanged.
