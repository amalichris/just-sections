import { examplesFor } from './examples'
import sectionRegistry from '../sections/registry'

/**
 * Discovers section fixtures for the gallery.
 *
 * `import.meta.glob` is Vite-only, which is fine: everything under `src/dev/`
 * is the local development harness and is excluded from the published package.
 * The library itself must stay bundler-agnostic — see `requireProps.js`.
 *
 * Auto-discovery rather than a hand-maintained list: a registry that had to be
 * edited twice per section is a registry that goes stale. `registry.js` remains
 * the source of truth for which sections exist; this only finds their fixtures.
 */
const fixtureModules = import.meta.glob('../sections/*/fixtures.js', { eager: true })

const fixturesBySection = Object.fromEntries(
  Object.entries(fixtureModules).map(([path, module]) => [
    path.replace('../sections/', '').replace('/fixtures.js', ''),
    module.default ?? [],
  ]),
)

// Presentation metadata only. Registry entries without a title still appear.
const titles = {
  'hero-split': 'Split hero',
  'hero-default': 'Cover hero',
  'benefits-carousel': 'Feature carousel',
  'benefits-default': 'Feature grid',
  'benefits-showcase': 'Scrolling showcase',
  'benefits-list': 'Benefits list',
  'how-we-can-help': 'How we can help',
  'how-it-works-default': 'Interactive walkthrough',
  'how-it-works-list': 'Step list',
  'story-default': 'Founder story',
  'statement-reveal': 'Statement reveal',
  'value-summary': 'Key figures',
  'pricing-banner-default': 'Pricing banner',
  'faq-default': 'FAQ accordion',
  'header-default': 'Site header',
  'footer-default': 'Site footer',
  'move-in-calculator': 'Move-in calculator',
  'legal-document-default': 'Legal document',
  'not-found-default': '404 page',
}

function category(id) {
  if (id.startsWith('hero-')) return 'Heroes'
  if (id === 'how-we-can-help' || id.startsWith('benefits-')) return 'Features'
  if (id.startsWith('how-it-works-')) return 'How it works'
  if (/^(story|statement|value)-/.test(id)) return 'Story & proof'
  if (id.startsWith('pricing-')) return 'Pricing & CTAs'
  if (id.startsWith('faq-')) return 'FAQs'
  if (id.startsWith('header-')) return 'Navigation'
  if (id.startsWith('footer-')) return 'Footers'
  return 'Utilities & legal'
}

const order = Object.keys(titles)
export const sections = Object.keys(sectionRegistry).map(id => {
  const fixtures = fixturesBySection[id] ?? []
  return { id, title: titles[id] ?? id, category: category(id), fixtures, examples: examplesFor(id, fixtures) }
}).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))

export function getSection(sectionId) {
  return sections.find((section) => section.id === sectionId) ?? null
}

export function getFixture(sectionId, fixtureId) {
  const section = getSection(sectionId)

  if (!section) return null

  return section.fixtures.find((fixture) => fixture.id === fixtureId) ?? section.fixtures[0] ?? null
}

/**
 * Widths worth checking, from `just-design-system/surfaces/web.md`.
 *
 * 375 and 430 are the two mobile ramp stops, 768 is the tablet breakpoint, 1024
 * is where sections switch to multi-column and sticky composition, and 1440 is
 * the top of the documented type ramp.
 */
export const VIEWPORTS = [
  { width: 375, label: '375', note: 'Mobile' },
  { width: 430, label: '430', note: 'Mobile large' },
  { width: 768, label: '768', note: 'Tablet' },
  { width: 1024, label: '1024', note: 'Desktop' },
  { width: 1440, label: '1440', note: 'Desktop large' },
]
