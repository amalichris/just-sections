# just-sections

A library of reusable landing-page section components for the Just product family. Pages are
composed from configuration, not hand-written JSX.

Consumers install it from a git tag and drive it entirely with data:

```jsx
import { ProductPage } from 'just-sections'
import 'just-sections/styles/tokens.css'
import config from './page.config'

<ProductPage config={config} />
```

Hosts can observe section interactions without putting functions into page config:

```jsx
<ProductPage
  config={config}
  onInteraction={({ sectionId, interaction, itemId }) => {
    // Forward stable identifiers to the host's analytics layer.
  }}
/>
```

Callbacks are optional. Sections emit only the interactions documented in their dossier; the
current FAQ reports `item_opened` and never includes question or answer copy.

A config may also carry optional page `meta` for search engines:

```js
export default {
  meta: {
    title: 'Dubai move-in cost calculator | JustEjari',
    description: 'Work out the cash you need to move in…',
    canonical: 'https://www.example.com/move-in-costs',
    structuredData: { '@context': 'https://schema.org', '@type': 'WebApplication' },
  },
  sections: [/* … */],
}
```

`ProductPage` updates the host page's existing `<title>` and description in place, and adds a
canonical link and JSON-LD only when supplied. Every field is optional; an absent field leaves
the host HTML's value as it is. Keep the host HTML's own title and description as the fallback
for clients that do not run JavaScript.

Today's consumer is JustEjari's `web/` department. JustConvert is next.

## Install

```bash
npm i git+https://github.com/amalichris/just-sections.git#v0.1.0
```

The package ships **source, not a build** — consumers are Vite, so no compile step is needed.
A future Next.js consumer would add `transpilePackages: ['just-sections']`.

Two things bite in CI and only in CI, both documented in `docs/learnings.md`:

- npm rewrites GitHub dependencies to `git+ssh://` in the lockfile no matter how the spec is
  written, so a build container with no SSH key fails even against this public repo. Rewrite
  the URL at the git layer before installing.
- A page importing markdown across a directory boundary with `?raw` needs
  `server.fs.allow: ['..']`. The symptom is inverted — the dev server 403s while the
  production build succeeds.

## Develop

```bash
npm install
npm run dev
```

Open `/gallery` (also the destination of `/`). Search by section or example and
filter by purpose. Press `/` to focus search. The portfolio uses example content and
artwork in `src/dev/`. Each section has one named default. Only distinct layouts
get extra examples. Optional eyebrows start unchecked in the content editor. The QA view at `/gallery?qa=1` uses each dossier's original
fixtures, including edge cases and inputs expected to render nothing.

The gallery also links to full-page previews at `/demo/justejari` (cover),
`/demo/justconvert` (split) and `/demo/404`. Both footers link to sample Terms
and Privacy documents. These dev-only compositions use `ProductPage` and cover
every registered section except the move-in calculator. Edit `src/dev/demoPages.js`
to change the sequence. Unknown demo paths lead to the 404 preview.

Open a section to select an example, edit content, toggle optional fields or replace
images. Compare shows the current draft beside an unchanged example. Press `F` for
a full-window preview, `Escape` to exit and `R` to replay when the page has focus.
Replay simulates a below-fold entrance for ordinary sections and scrolls through
the statement and key figures. Scroll inside the frame to test the fixed header,
device parallax and pinned sections. Editing content does not replay entrances.
Reduced motion simulates the preference inside the preview only. The system preference
still applies when the checkbox is off.

Frames use real 375, 430, 768, 1024 and 1440px viewports. Fit scales the frame visually.
Actual size scrolls horizontally when necessary. Check the measured width before
evaluating a breakpoint. Share a preset with its URL, for example
`/gallery/hero-default?fixture=editorial&width=375`. Draft edits stay in memory until
leaving the section. Copy config exports one JSON page entry with embedded images.
For production, substitute the consuming site's optimized assets. The JSON panel keeps
local paths for inspection. No gallery assets or product pages ship in the package.

## Adding a section

1. Copy `src/sections/_template/` to `src/sections/<section-id>/`.
2. Write `plan.md` (the decision record) and `prompt.md` (the execution contract). Both carry
   the same **Section ID** and **Revision**; if they disagree, the dossier is not ready.
3. Implement the component and its CSS in that folder.
4. Write `fixtures.js` — a dressed `default`, a `minimal` with required props only, one per
   variant, and at least one invalid config marked `expectsNothing: true`.
5. Register it in `src/sections/registry.js` and review it in the gallery at every width.

See [AGENTS.md](AGENTS.md) for the full workflow and the page composition contract.

## Layout

```
src/
  index.js                # Package entry point
  ProductPage.jsx         # Renders a page from its config
  sections/               # One self-contained dossier per section
    registry.js           # config `type` → component
    types.js              # Shared content shapes (Cta, Media, Brand, NavigationItem)
    requireProps.js       # Required-prop guard
    fixtureMedia.js       # Inline placeholder imagery for fixtures
  styles/
    tokens.css            # --just-* design tokens, nothing else
    reset.css             # Global reset — standalone sites only
    fonts.css             # Outfit + Inter
  dev/                    # Gallery and QA tools. Not published
    media/                # Gallery-only artwork and example images
  main.jsx, App.jsx       # Dev harness entry. Not published
docs/
  learnings.md            # Durable, non-obvious insights
  design-system/design.md # Pointer to the just-design-system repo
  inspiration/            # Reference archive, not production code
```

A host embedding a single section imports `tokens.css` only — `reset.css` would fight its own
global styles.

For a short parchment crossfade on same-origin document navigation, include the
following rule in the head of both pages before scripts.

```html
<style>
  @media (prefers-reduced-motion: no-preference) {
    @view-transition { navigation: auto; }
  }
</style>
```

The reset includes the transition styling. Sites with their own reset can import
`just-sections/styles/navigation.css` alongside tokens on both documents. This
stylesheet applies to the whole document. Client-side router updates, unsupported
browsers and reduced motion retain normal navigation.

## Design authority

`~/Programming/just-design-system` is the family-level source of truth: `foundations.md` for
tokens, type, spacing, and motion; `surfaces/web.md` for how a landing page is built. This
repo restates none of it.

## Planning sections

Every section keeps its `plan.md` and `prompt.md` in its dossier under `src/sections/`.
For work spanning sections, use the repo’s `.skills/prd-architect` with `prd/_template/`;
[PRD-001](prd/001-editorial-sections/prd.md) coordinates the editorial sections and release.
The PRD references dossiers instead of replacing their contracts.

`benefits-list` adds text-led divider rows with optional decorative icons. `value-summary`
adds one to four static facts with labels and optional qualifications. Both are driven by
page configuration; their galleries cover minimal, complete, long-copy and invalid cases.
