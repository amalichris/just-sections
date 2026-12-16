# Statement reveal plan

- **Section ID:** `statement-reveal`
- **Revision:** `0.7`
- **Status:** Implemented
- **Products / variants:** Product-agnostic landing section

## Goal

Give the reader one uninterrupted statement after the benefits and before pricing.

## Inspiration and design

The supplied image gives the direction for muted, revealed, and accent text. The Philosophy
and Sticky Card Stack entries in the inspiration index give a type-led statement and a
native scroll cover. Use the parchment page surface, Outfit heading, stone-gray muted type (3.31:1), near-black
revealed type, and sienna emphasis (revision 0.3; 0.1-0.2 were near-black with ivory and coral.
Coral is 2.83:1 on parchment, under the 3:1 large-text floor, so the accent moved to sienna, 3.93:1). No media or ghosted duplicate text.

## Public configuration

`phrases` is a nonempty array of unique `{ id, text, accent? }` entries. Each phrase is
rendered within a single heading with an optional `eyebrow` above it, with a space between phrases. `id` defaults to `statement`.

## Behavior

Use normal page flow and native scrolling. The statement changes word colors in place
without pinning the preceding section. Reduced motion keeps the full text readable.

## Acceptance

Check stacking, forward and reverse reveal, no hidden text after zoom or on short screens,
and static reduced-motion presentation. Review in a production landing page at 375, 768,
and 1280px.

**Revision 0.4:** the statement is sized to the screen. Script picks the largest font size at which the heading fills about 90% of the small-viewport height (`100svh` less the stage padding) with no word wider than the line, refitting only when width or `svh` changes. On phones the longest word usually sets the size; on wide screens the height does. The CSS clamp remains the no-script fallback.

**Revision 0.5:** no cover and no pinning. The statement sits in normal page flow, and the preceding section is untouched. The reveal is word by word: from the moment the section's top reaches 60% of the viewport height, so the muted statement is seen first, until it fills the screen (its top at the viewport top), words switch from stone gray straight to their phrase colour in order, with no in-between colours, and reverse on scroll back. Reduced motion stays static. The 0.4 screen fit is kept. The heading is then set at 80% of that fitted size, for an editorial margin around the statement.

Revision 0.6 constrains the stage column to the available width during font fitting.
A long word must never expand the grid while the binary search measures candidate sizes.
Disable heading transitions so the reduced-motion reset cannot delay synchronous font measurements.
Measure the viewport on initial layout and resize only. Check horizontal overflow at
375, 430, 768, 1024 and 1440px in both directions, including reduced motion.

Revision 0.7 — Studio's “Part of your team” uses this same reading reveal.
Optional eyebrow text sits 16px above the heading, outside the reveal. Subtract
its measured height and gap before fitting. Omit by default in the portfolio.
Balance short headings to avoid a single trailing word. Check wrapped labels and the original unlabelled configuration at all widths.
