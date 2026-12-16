# Default header implementation prompt

- **Section ID:** `header-default`
- **Revision:** `0.18`
- **Companion plan:** [`plan.md`](plan.md)

## Preflight

1. Confirm this file and `plan.md` use the same Section ID and Revision.
2. Read `plan.md` and `docs/design-system/design.md` before editing code.
3. Review the cited Finsyc, Kelo, and Nura sources only for the documented header mechanics.

## Implement

Build the fixed landing header described in `plan.md`.

- Keep the component and CSS in this folder.
- Do not read `window` during rendering or state initialization. Start unscrolled on server and client; CSS owns mobile appearance, while the effect reads `matchMedia` for scroll thresholds.
- Require `brand` and `cta`; do not add product copy defaults, a menu, or additional actions. The wordmark comes from `brand.label` — no product name is hardcoded.
- Treat `navigation` as optional: omitted or empty, render no link list. The grid must keep the wordmark left and the CTA right without it.
- Render standard fragment anchors from `targetId` values.
- Use the approved Glass Pill CTA only on desktop/tablet; morph to the defined Sienna Brand Pill at 64px down-scroll and return at 32px up-scroll.
- Keep mobile unboxed with safe-area-aware 12px top and 20px horizontal insets; mobile CTA is Sienna from page load.
- On hover, change the desktop/tablet resting glass CTA to Sienna; use the documented deeper-Sienna hover state once the CTA is already Sienna.
- At 16px mobile scroll, fade in the approved full-width glass rail behind the controls and clear it at 4px or less. Do not reuse or reset desktop pill styles on mobile.
- Apply the approved marketing type scale: 20/24px wordmark and 16px header controls.
- Preserve 44px targets, focusBlue focus treatment, press scale, and reduced-motion behavior.
- When `cta.badge` is supplied, render that image (44px height, auto width) in place of the label and strip the pill chrome — no background, border, backdrop-filter, or hover/scroll recoloring — at every header state. Keep focusBlue outline and the 0.97 press scale.
- When `cta.target` is `_blank`, pass it through to the link and pair it with `rel="noreferrer noopener"`.
- In the scrolled glass-pill state, give a badge CTA 14px extra right margin (the difference between the nav's 6px padding and the wordmark's 20px left inset) so it doesn't sit flush against the pill edge the way a self-padded text pill wouldn't.

- Add the approved ivory upper inset rim to the scrolled desktop/tablet pill; preserve its existing warm ring, fill, and filter.
- Render the mobile background as one decorative, pointer-transparent pseudo-element contained within the original header height, with no extension below it. Use an ivory tint gradient (88% at the top, 64% near the controls, transparent at the lower edge); fade its opacity on scroll-state changes. Keep the wordmark and CTA visible. Do not apply mobile blur layers, backdrop filters, masks, or a bottom rule.
- Use section-local CSS variables for opaque ivory/no-filter fallbacks under unsupported backdrop filtering, reduced transparency, and increased contrast. Keep nav labels fully opaque in these states, and do not restyle badge CTAs or Sienna CTA states.
- Disable the CTA active transform under reduced motion as well as transitions.

## Verify and synchronize

1. Run lint and build checks.
2. Inspect the preview route at desktop, tablet, and mobile widths.
3. Verify anchor targets, top/scrolled states, focus handling, and reduced motion.
4. Update this file and `plan.md` together, incrementing Revision if implementation changes a decision.

Revision 0.15: track the current section on scroll (rAF-throttled, passive) and mark its link with `aria-current="location"`; style it at full opacity with a 2px underline. No prop change.

Revision 0.16 — Keep the current link underlined during previews. Draw a 2px line
on keyboard focus and a finer 1px preview on hover, retracting toward the
right over 400ms. Keep focus rings and aria-current independent of hover. Check
reverse scroll, touch, reduced motion and unchanged mobile navigation.

Revision 0.17 — On split pages crossfade the hero wordmark into the fixed header at the existing threshold. Keep the header accessible while it contains focus. No motion under reduced motion. Reserve a 12px mobile column gap and use 16px side padding on text CTAs below 360px for 320px reflow. Check phone, tablet and desktop layouts.

Revision 0.18 — Use siennaSolid for solid primary button backgrounds, matching borders and rings, and the hover mix. Check ivory label contrast at rest and on hover. Keep all other accent colours unchanged.
