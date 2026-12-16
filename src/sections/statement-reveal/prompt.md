# Statement reveal implementation prompt

- **Section ID:** `statement-reveal`
- **Revision:** `0.7`
- **Companion plan:** [plan.md](plan.md)

Use the approved motion direction and existing design tokens. Register the section, render
the statement once in a heading, and tie activation to native scrolling. Verify full cover,
forward and reverse phrase progression, and the static presentation on reduced motion.

Revision 0.2: pin whichever `section` precedes the statement while the panel covers it, not only `benefits-list` panels.

Revision 0.3: parchment surface, near-black revealed type, stone-gray unrevealed type, sienna accent.

Revision 0.4: fit the heading's font size to the screen (binary search; ~90% of `100svh` minus stage padding; no word overflow; whole-word wrapping while fitted). Refit on width or `svh` change only.

Revision 0.5: remove the sticky stage, the 172svh scroll track and the pinning of the preceding section. Wrap each word in `.statement-reveal__word` and toggle `data-revealed` on the first N words from the section's progress between its top at 60% of the viewport height and its top reaching the viewport top, so the reveal completes exactly when the section fills the screen; unrevealed words are stone gray, revealed words their full phrase colour, nothing in between. Set the heading at 80% of the fitted size.

Revision 0.6 constrains the stage column to the available width during font fitting.
A long word must never expand the grid while the binary search measures candidate sizes.
Disable heading transitions so the reduced-motion reset cannot delay synchronous font measurements.
Measure the viewport on initial layout and resize only. Check horizontal overflow at
375, 430, 768, 1024 and 1440px in both directions, including reduced motion.

Revision 0.7 — Studio's “Part of your team” uses this same reading reveal.
Optional eyebrow text sits 16px above the heading, outside the reveal. Subtract
its measured height and gap before fitting. Omit by default in the portfolio.
Balance short headings to avoid a single trailing word. Check wrapped labels and the original unlabelled configuration at all widths.
