# Benefits carousel plan

- **Section ID:** `benefits-carousel`
- **Revision:** `0.12`
- **Status:** Implemented
- **Products / variants:** Configurable Just landing-page feature section; `mediaBackdrop` variant per item. First expected consumer is JustConvert's main landing page

## Conversion goal

Answer "would I actually use this?" one feature at a time. `benefits-default` weighs three outcomes against each other and `benefits-showcase` scans a run of problems; this section gives each feature a full-width card and lets the reader choose which to look at. It carries no CTA.

## Inspiration extraction

- **Catalog entry:** `docs/inspiration/sections.md` → Features → *Aura — Digital protection for everything that matters*.
- **Source material:** the live section at `https://www.aura.com` (`section.section_safetyhp-digital`), measured at 375, 768 and 1440.

| | 1440 | 768 | 375 |
| --- | --- | --- | --- |
| Card | 1120×600, 560/560 split, 24px radius | 672×600, 336/336 | — |
| Type | 32px title, 18px body, text bottom-aligned | same | — |
| Selection | Title tab row, 40px arrows, 12 × 8px dots, peek of next slide | same | 12-item accordion, 343×240 image above the text |

- **Keep:** split card with text bottom-aligned; a title row that names every feature; prev/next; the accordion switch on mobile.
- **Adapt:** Aura's dark surface becomes an ivory card on parchment; dots become the tab row (a named destination, and 44px targets); the slide-with-peek becomes a 200ms fade in a fixed-height stage.
- **Exclude:** the per-card icon (would need an icon-by-name lookup), the peek, and Aura's accessibility: its arrows are unlabelled `<a>` elements and its dots are 8×8px.

## Just design-system translation

Implements **Marketing Features Carousel** (`surfaces/web.md` §9), agreed with the user on 2026-09-18 and recorded in the design system in the same change.

- Card: `ivory`, 24px Marketing Landing Card Radius, Ring elevation, `min-height: 560px`, 50/50 split from 768px.
- Tabs are pills: Warm Sand Pill (unselected, `charcoalWarm`) and `nearBlack` with `ivory` text (selected — the `surfaceInverse` role foundations §2.1 names for selected chips). Inter 16px w500 (foundations' pill-label size), 24px horizontal padding, 44px minimum height.
- Arrows: Navigation circular icon button (40px `ivory`, Ring, `charcoalWarm` Lucide chevrons at 16px, 44px hit area).
- Media panel: the Benefits Showcase backdrop rule (colour token or backdrop image, exactly one) with the Process Story stage placement (contained, centred, 24px sides, 44px top, bottom edge).
- Accordion: the Marketing FAQ trigger, divider, Plus, focus, press and 200ms disclosure; 420px media stage.
- Mobile rail: the Benefits Showcase Rail's mobile mechanics (full-width snap scroller, `clamp(240px, 68vw, 300px)` cards, 16px gap, 3:4 frames with the caption beneath).
- Backdrop photos fill their panel or frame edge to edge; mobile frames and stages carry no Ring.

### Unframed presentation (selected 2026-10-21)

`presentation: 'unframed'` serves screenshots with working notes. Keep the controls, type,
split, fade and stable stage; remove the ivory card, Ring, outer radius, media fill and inset.
Copy stays left-aligned and is vertically centered beside the screenshot. From 768px the columns have a 48px gap and the
media stage is 560px tall; long copy can grow the overall stage. Screenshots are contained in
full without cropping or stretching. Default image alignment is top; an explicit per-item
top/bottom alignment still applies. Mobile keeps a transparent, square 420px accordion stage
or the existing 3:4 rail stage. Arrows retain their existing circular button treatment.

Unframed requires `media` on every item and forbids both backdrop fields; supplied backdrop
content is rejected rather than silently discarded. Default `card` behavior is unchanged.

## Public configuration

| Prop | Kind | Notes |
| --- | --- | --- |
| `title` | required | Section heading; also labels the tab list |
| `items` | required | 3–12 `{ id, title, description, mediaBackdrop? , mediaBackdropImage?, media? }` with unique ids |
| `presentation` | variant | `card` (default) \| `unframed`; unknown values render nothing |
| `items[].mediaBackdrop` | variant | `chianti` \| `sky` \| `cypress` \| `sunflower` \| `charcoal`; makes `media` required. Card only; forbidden in unframed |
| `items[].mediaBackdropImage` | optional | `Media`, filled with `cover`; makes `media` optional. Exactly one of the two backdrop fields in card; forbidden in unframed |
| `items[].media` | optional / required by variant | Contained `Media`; required in unframed, with neither backdrop field |
| `items[].mediaVerticalAlignment` | variant | `bottom` (card default) \| `top` (unframed default); in card, top seats `media` on the panel's top edge with the 44px space below it, at every width. Any other value renders nothing |
| `items[].label` | optional | Nonblank tab text. When omitted, the pill shows `title`. The card heading always shows `title` |
| `items[].descriptionOnMobile` | optional | Replaces `description` in the accordion or rail below 768px |
| `eyebrow`, `subtitle` | optional | Intro copy |
| `titleOnMobile`, `subtitleOnMobile` | optional | Replace `title` and `subtitle` below 768px. `subtitleOnMobile` alone shows a subtitle on mobile only |
| `layoutOnMobile` | variant | `accordion` (default) \| `rail`, below 768px; any other value renders nothing. Tablet and desktop always use the tabs |
| `id` | optional | Defaults to `benefits-carousel` |
| `onInteraction` | optional | `{ sectionId, interaction: 'item_selected', itemId }` when a reader makes a different item active |

Invalid or incomplete items render nothing and are reported in development.

## Behavior and responsive design

- **768px+:** intro, tab row, card stage, controls. Every card sits in one grid cell, so the stage is as tall as the tallest card and never jumps. The tab row scrolls horizontally when it overflows; selecting an item scrolls only the row (never the page) to reveal its tab. Arrows are disabled at the ends; the counter reads `n / total`.
- **Below 768px, `accordion`:** single-open accordion, first item open, description above a 420px media stage.
- **Below 768px, `rail`:** native horizontal scroll with snapping and a peek, first card on the gutter, trailing gutter kept by a flex spacer (iOS Safari drops end padding). No selection state and no `onInteraction` events.
- Both expressions are rendered and CSS picks one, so server output is identical at every width. One `activeId` drives both; if the accordion closes every item the card view shows the first.
- Mobile copy (`titleOnMobile`, `subtitleOnMobile`, `items[].descriptionOnMobile`) is rendered beside the default and CSS picks one at 768px; the rail and accordion read the item's mobile description directly. An empty string renders nothing.
- No autoplay. Reduced motion removes the fade, disclosure and press transitions.

## Accessibility

- WAI-ARIA tabs: `role="tablist"` named by the section heading, `role="tab"` with `aria-selected` and `aria-controls`, roving `tabIndex`, Left/Right/Home/End with automatic activation. Inactive panels are `inert` and hidden.
- Arrows are labelled buttons ("Previous", "Next") controlling the current panel; the counter is `aria-hidden` because the tabs announce position.
- Accordion triggers are buttons in `h3` with `aria-expanded`; closed regions are `inert`.
- The rail's scroll container is focusable (`tabIndex=0`), `role="group"` and named by the section title, with a `focusBlue` ring; each card has an `h3`.
- All controls: 2px `focusBlue` focus ring, 44×44px targets, 0.97 press scale.

## Acceptance checks

- [x] Follows the design system with no unapproved exceptions.
- [x] Exposes only the documented configuration and variants.
- [x] Works at 375, 430, 768, 1024 and 1440 with no horizontal page overflow.
- [x] Keyboard: Home/End/Arrow keys move focus and selection; arrows disable at the ends.
- [x] Invalid fixtures (2 items, 13 items, colour without media, both backdrops, no title, unknown `layoutOnMobile`, unknown `mediaVerticalAlignment`) render nothing.
- [x] `mediaVerticalAlignment: 'top'` seats the capture on the top edge in the card, accordion stage and rail frame; other items stay on the bottom edge.
- [x] Mobile copy: below 768px the heading, subtitle and item descriptions show their mobile alternatives; from 768px the defaults. The heading's accessible name is the visible copy. An empty mobile string renders nothing.
- [x] Mobile rail: full width, first card on the heading's edge, 20px trailing gutter, no page overflow; hidden from 768px.
- [x] Unframed gallery review at all five widths: no chrome, complete images, vertically centered copy, stable stage, accordion and rail.
- [x] Unknown presentation and invalid unframed media/backdrops render nothing.
- [x] Reviewed in the gallery (prior revisions).
- [x] `prompt.md` has the same Section ID and Revision as this plan.

## Implementation notes

- **0.2:** tabs became pills (user request, 2026-09-19). Dark Charcoal only exists at 8pt, so the selected pill uses `nearBlack` (`surfaceInverse`, "selected chips"); labels moved from 14px to foundations' 16px pill-label size.
- **0.4:** added per-item `mediaVerticalAlignment: 'top'` (JustConvert request, 2026-09-24, for a converter-picker sheet that reads only from the top), mirroring Process Story's top alignment. Design system: `surfaces/web.md` §9 Marketing Features Carousel, updated the same day.
- **0.5:** added optional `titleOnMobile`, `subtitleOnMobile` and `items[].descriptionOnMobile` (JustConvert request, 2026-09-24). Its landing and Emirates pages had rendered two full carousels behind a page-level viewport switch to get shorter copy on phones; this puts that choice in one section. Content only, no visual change. Design system: `surfaces/web.md` §9, updated the same day.
- **0.3:** added `layoutOnMobile: 'rail'` (user request, 2026-09-19; a tablet option was considered and dropped). Backdrop photos confirmed edge to edge; mobile frames and stages lost their Ring, and the gallery's photo placeholder switched to `fixtureMedia`'s `photo` variant, because the default `panel` placeholder's own inset border had read as padding and a frame.

- **0.6:** optional unframed presentation for screenshots and working notes. No consumer migration is required.

## Verification — revision 0.6, 2026-10-21

- `npm run lint` and production `npm run build` pass.
- All 21 fixtures checked in the browser at 375, 430, 768, 1024 and 1440 CSS pixels
  (105 fixture/width checks): valid fixtures render, invalid ones render nothing, no
  page overflow, and no broken loaded images. Default card fixtures remain valid.
- Unframed accordion and rail visually inspected; accordion switches the expanded item,
  rail scrolls horizontally without page overflow. Tablet/desktop retain the split.
- Desktop Home and ArrowRight change focus and selection. Portrait, landscape and square
  slides all measure a 560px stage. Copy is vertically centered with zero card padding; card and
  media backgrounds are transparent, with no card Ring or radius; images use contain.
- Existing reduced-motion CSS still covers every transition/press state; no new motion was
  added. The OS reduced-motion preference was not toggled during this verification.
- Shared authority records the approved presentation in its web surface and changelog.

## Release verification — v1.14.0, 2026-10-21

The owner selected vertically centered, left-aligned copy. `npm run lint`, production build,
and `npm pack --dry-run` pass (82 package files; no dev harness, docs directory or image assets).
All 21 fixtures pass render/invalid/overflow/image checks at 375, 430, 768, 1024 and 1440 against
the production preview in the Codex Chromium browser (105 checks). Centered unframed layout
visually inspected. Firefox is installed but computer-use access was denied; Firefox rendering
remains unverified. Existing reduced-motion rules were inspected; OS preference not toggled.
JustConvert and JustEjari upgrades are deferred; the build-story Site is the adopting consumer.


## Card media hover — revision 0.7

Approved in PRD-002 and the shared Features carousel media hover extension. In card
presentation only, scale foreground/backdrop images to 1.025 on their media container's
hover, with 350ms cubic-bezier(0.32, 0.72, 0, 1). Gate both transition and transform on
hover:hover, pointer:fine and prefers-reduced-motion:no-preference. Bottom/top foreground
anchors follow attachment; backdrops center. Containers stay still and clip overflow.
Reverse immediately from the current scale on leave; no delay, bounce, cursor, click
behavior, focus stop, or touch-scroll handler. Touch-only and reduced-motion remain
static. Unframed and hero remain unchanged. Reuse existing photo, alignment, rail and
unframed fixtures; verify pointer interruption and eligibility changes in production CSS.


## Mixed screen artwork — revision 0.8 (approved 2026-10-28)

Optional per-item `mediaLayout`: `standard` (default), `wide-screen`, or `phone-screen`.
Optional `mediaOnMobile: Media` supplies a native picture source below 768px. Both are
card-only; unknown layouts, malformed media and unframed combinations render nothing.
No existing consumer configuration needs migration. No product names, assets or alt selectors
belong in library CSS. `picture` uses display:contents and foreground hover still reaches img.

Wide-screen: centered complete media, 24px insets; desktop 35/65 split and 600px minimum
height; tablet 768–1023 stacks text over a minimum 520px media area. Mobile rail card is
1.6× standard width (384–480px, 108.8vw), same 320–400px frame height as standard cards,
16px insets. Native rail scroll reveals the wider-than-viewport card; no page overflow.
Center hover anchor; existing fine-pointer/reduced-motion gates remain unchanged.

Artwork contract: wide transparent canvas 600×400, screen 560×393.943 centered. Phone
canvas 400×600, screen 360 wide; phone-screen mobile source has zero top canvas padding.
The mobile phone inset is half the frame height minus half the displayed wide screen height
(.656572 × available wide canvas width). This aligns visible top edges without rescaling
phones or leaving a gap at the bottom. Normal desktop artwork remains unchanged. Top-attached
sheets and backdrop photos retain existing placement. These are artwork proportions, not
hardware styling; the consumer owns screen corner masks and exports. Alternate media
must preserve the base canvas aspect ratio. Accordion keeps its existing stage height;
phone top-edge matching applies only to rails.

Acceptance: review default + mixed-screen fixtures at 375/430/768/1024/1440, validate
unknown layout/media rejection, stable stage, no body overflow, keyboard tabs and rail,
complete wide screens and existing pointer/reduced-motion behavior; build/lint/package audit.

### Revision 0.8 release verification

Production gallery: 60 fixture/width combinations in Chromium (mixed screens, two new invalid
cases, default/minimal/colour/top-aligned/mobile-copy/photo/rail/unframed variants at
375/430/768/1024/1440). No body overflow or broken loaded images; invalid cases render
nothing. Build, lint and pack audit pass: 82 package files, no dev/pages/docs/image files.
Firefox is not exposed by the available browser connection; its rendering remains unverified.

- **0.9:** added optional `items[].label` for short tab pills beside longer card headlines (JustEjari request, 2026-11-20). Content only, no visual change.

## Hover to select and cross-dissolve — revision 0.10 (approved 2026-12-02)

Owner request (JustConvert): on desktop, resting the pointer on a pill selects it, and the card
change is smooth. Only for `(hover: hover) and (pointer: fine)` with a mouse or pen pointer, after
a 90ms dwell so sweeping across the row does not flick through cards; leaving before then
cancels. Hover never moves focus; keyboard, click and touch keep their behaviour, and
`onInteraction` reports the change as the usual `item_selected`. The default card change becomes
a cross-dissolve: the incoming card, stacked above, fades in over 400ms with
`cubic-bezier(0.32, 0.72, 0, 1)` while the outgoing card holds, so the stage never dips to the
page. Unframed cards have no fill, so they keep a crossfade (out 250ms, in 400ms after 100ms).
Pill colours change over 300ms on the same curve. Reduced motion removes every transition; the
content still changes. No prop change. This supersedes web §9's "incoming card uses the 200ms
fade" for this section; the design-system record still needs the matching line.

Acceptance: hover selects after the dwell in Chromium at 1440; focus stays on the page; the
incoming card reaches full opacity in about 400ms while the outgoing stays opaque; unframed and
reduced motion as above; build, lint and pack audit.

Revision 0.11 enforces the nonblank label requirement. The blank-pill-label fixture must render nothing at every gallery width. The pill-labels fixture retains its short labels.

Revision 0.12 supersedes earlier motion guidance. Settle screenshots inside the dissolving panel, with a shorter rise on phone disclosure. Preserve tab focus and rail gestures. Check mobile, tablet, desktop and immediate final states with reduced motion.
