# Pricing banner default plan

- **Section ID:** `pricing-banner-default`
- **Revision:** `0.10`
- **Status:** Implemented
- **Products / variants:** Configurable Just landing-page acquisition banner; initial JustEjari composition, extended for JustConvert's App Store CTA

## Conversion goal

Give JustEjari landing visitors a clear, low-friction reason to open the Mini App without presenting plans or billing: begin with three free PDF generations.

## Inspiration extraction

- **Catalog entries:** Finsyc — Pricing 01; Kelo — Pricing.
- **Source material:** `docs/inspiration/full-landing-page-1/full-landing-page-prompt.md`, `docs/inspiration/full-landing-page-2/full-landing-page-prompt.md`, and the user-supplied pricing-banner reference image.
- **Keep:** a concise pricing-adjacent conversion promise and primary action.
- **Adapt:** a single centered banner rather than tier cards, with Just warm tokens and typography.
- **Exclude:** plans, prices, billing toggle, feature lists, card treatments, imagery, and hover effects.

## Just design-system translation

The approved Marketing CTA Banner extension defines the full-width `darkSurface` field, `coral` Inter eyebrow, `ivory` Outfit title, `warmSilver` Inter subtitle, and Sienna Brand Pill CTA. The CTA is 44px high with 24px intrinsic horizontal padding, `focusBlue` focus treatment, Whisper elevation, a deeper-Sienna hover state, and 0.97 press feedback. No imagery, custom button treatment, or decoration is used.

**Proposed exception, agreed for JustConvert:** as in `header-default`, a CTA may supply `badge` to render a fixed external asset — Apple's official App Store badge — unmodified in place of the pill: no dark-surface pill background, border, or hover recoloring, only the 44px target, focusBlue outline, and 0.97 press scale remain. Same rationale as `header-default`'s § Just design-system translation; not a new button style.

**Card frame (agreed 2026-09-25, `surfaces/web.md` §9 Marketing CTA Banner):** the same content in an inset card instead of the band. The section takes the `parchment` page background and the page gutters (20px; `clamp(24px, 4.444vw, 64px)` from 768px) with no block padding, since the neighbouring marketing sections carry the 96 / 128px rhythm. The card is `min(100%, 1120px)` wide, centred, 24px radius (Marketing Landing Card Radius), `darkSurface` with a 1px `ringWarm` Ring — the light values of `surfacePremium` and `ringPremium`. Card padding is 64px × 24px, 96px × 64px from 768px; the band's 440 / 480px minimum block size moves onto the card. Content, type ramp and CTA are unchanged. Dark values (`cocoa`, `coral` 45% Ring, `nearBlack` page) are documented in the design system and are not rendered: web has not adopted dark appearance.

## Public configuration

**Required.** Missing either of these renders nothing and reports the omission in development.

- `title`: conversion heading string.
- `cta`: `Cta` — `{ label, href, badge?, target? }`. When `cta.badge` (a `Media`) is supplied, the banner renders that image in place of the pill. When `target: '_blank'` is supplied, the link opens in a new tab with `rel="noreferrer noopener"`.

**Optional.** Absence of the value is the only signal; there is no `show`-style boolean.

- `eyebrow`: uppercase label above the title.
- `subtitle`: supporting copy below the title.
- `id`: section id, defaults to `pricing`.

**Variant.**

- `frame`: `band` (default) or `card`. Any other value renders the band, so a typo never removes the closing call to action.

The 16px space above the title belongs to the eyebrow-to-title pair, so omitting the eyebrow leaves no residual margin. The `frame` variant is the only one. There are no optional CTA states, plan data, billing controls, or assets.

## Behavior and responsive design

The section is centered at all viewport widths with a 960px maximum content measure and a 640px subtitle measure. It has a 440px minimum block size with 20px mobile gutters, then a 480px minimum block size with responsive 24–64px gutters at 768px and up; it grows for text reflow and never uses viewport height. Typography is eyebrow 12px; title 36/40/48/64px and subtitle 16/16/18/20px at 375/430/768/1440px. The initial JustEjari content uses “Simple from the start,” “Start with 3 PDF generations free.”, and a CTA labeled “Open JustEjari.”

## Accessibility

The section is labelled by its `h2`. Its CTA is a native link with a 44px minimum target and visible `focusBlue` focus. The content has no images or motion beyond press feedback; reduced motion disables the transition and scale.

## Acceptance checks

- [x] Follows the approved Marketing CTA Banner design-system extension.
- [x] Exposes only the documented configuration and no billing UI.
- [x] Centers and reflows at 375px, 430px, 768px, and 1440px without viewport-height sizing.
- [x] Uses a 44px CTA link with keyboard focus and reduced-motion handling.
- [x] `prompt.md` has the same Section ID and Revision as this plan.
- [x] A `cta.badge` renders as an unstyled image link with no pill chrome or hover recoloring.
- [x] `cta.target: '_blank'` opens the CTA in a new tab with safe opener isolation.
- [x] `frame: 'card'` renders the inset card at 375px, 768px and 1440px without horizontal overflow; an omitted or unknown `frame` renders the band unchanged.

**Revision 0.7:** added the `frame` variant with the `card` frame.

**Revision 0.6:** added the optional `cta.target` behavior so external acquisition links can explicitly open in a new tab.

## Implementation notes

The CTA href is page-supplied and this library has no opinion about its value. JustEjari's page config, now in that product's `web/` department, still carries `#pricing` as a preview-safe placeholder because the live Mini App URL was not available when the page was written — replacing it is a change there, not here.

## Editorial landing update

Add optional `offer` content with a required trial heading, trial description, price, unit and description, along with optional payment terms. In this presentation render the title and CTA on one side and the offer on the other. Stack on small screens. Keep previous card and band layouts when the offer is omitted.

Revision 0.9 supersedes earlier motion guidance. Ease warm charcoal into the dark surface on entry. Maintain text contrast and keep the CTA live. Check mobile, tablet, desktop and immediate final states with reduced motion.

Revision 0.10 — Use siennaSolid for solid primary button backgrounds, matching borders and rings, and the hover mix. Check ivory label contrast at rest and on hover. Keep all other accent colours unchanged.
