# Split demonstration hero

- **Section ID:** `hero-split`
- **Revision:** `1.2`

## Conversion goal

Let visitors try a product story by selecting a headline word, then continue via an optional link.

## Source and design translation

The hero-section-1 prompt and code in docs/inspiration pair a two-tone headline with a capture.
Use JustConvert's SplitHero exploration for the painted stage, selectable words and device sequence.
Apply the approved split demonstration pattern in web §7 with parchment, Outfit 500, Sienna,
ring pause control and focusBlue. Keep campaign copy, assets and header logic in the host.

## Public configuration

Required `wordmark` and `accent` strings, decorative `painting` Media, `description` text
alternative and nonempty `lines` of {id, label, screens}. Each line needs one or more
{id, media, shape?, tap?} screens with Media and optional tap [x,y] percentages from 0 to 100.
Screen shape variant defaults to portrait, with wide as the alternative.
Optional `id`, `note`, text `action` (Cta label, href and target) and `onPastHero` callback
at 55% scroll. Omit optional content without spacing. Invalid required data renders nothing.

## Behavior and acceptance

At 375, 430 and 768 check the stacked stage. At 1024 and 1440 check equal columns.
Allow long accents to wrap. Check keyboard, touch and mouse selection, a 4.2s hold per
screen, optional final 900ms tap cue, 2.2s rest, pause and resume. Reduced motion stops
cycling and spatial feedback immediately. Verify unique heading references, 44px targets,
screen reader description, invalid fixture and no overflow.

Revision 1.1 supersedes earlier motion guidance. Bring the device and headline words in sequence. Crossfade outgoing and incoming screens without an empty frame. Preserve pause and manual selection. Check mobile, tablet, desktop and immediate final states with reduced motion.

Revision 1.2 — Suspend automatic playback while offscreen, hidden or navigating headline words by keyboard. Respect manual pause across re-entry. Fade the wordmark into the fixed navigation on scroll. Keep pointer and touch controls available. Check phone, tablet and desktop layouts.
