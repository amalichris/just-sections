import { getSection } from './galleryData'
import coast from './media/coast.webp'
import terrace from './media/terrace.webp'

// Reuse the portfolio's dressed examples so pages follow changes to the sections.
function section(type, id, overrides) {
  const { props } = getSection(type).examples[0]
  return { type, id, props: { ...props, ...overrides } }
}

function header(label, navigation, cta) {
  return {
    type: 'header-default', slot: 'header',
    props: { brand: { label, href: navigation ? '#top' : '/gallery' }, navigation, cta },
  }
}

function footer(productName, href) {
  return {
    type: 'footer-default', slot: 'footer',
    props: {
      productName, brand: { label: productName, href },
      privacyHref: '/demo/privacy', termsHref: '/demo/terms',
    },
  }
}

const navigation = [
  { label: 'Features', targetId: 'features' },
  { label: 'How it works', targetId: 'how-it-works' },
  { label: 'FAQ', targetId: 'faq' },
]
const walkthrough = { label: 'See how it works', href: '#how-it-works' }

const ejari = [
  header('JustEjari', navigation, { label: 'View pricing', href: '#pricing' }),
  section('hero-default', 'top', { cta: walkthrough }),
  section('benefits-default', 'features'),
  section('how-we-can-help', 'help'),
  section('how-it-works-list', 'how-it-works', {
    title: 'Start with the lease.',
    subtitle: 'Gather the details before you sit down to sign.',
    steps: [
      { id: 'home', title: 'Identify the property', description: 'Check the unit number and address against the title deed.' },
      { id: 'people', title: 'Add both parties', description: 'Use the names and contact details of the tenant and landlord.' },
      { id: 'rent', title: 'Set the payment dates', description: 'Enter the annual rent, number of cheques and dates for each payment.' },
    ],
    cta: { label: 'Review the checklist', href: '#checklist' },
  }),
  section('benefits-list', 'checklist', {
    title: 'Before you sign',
    items: [
      { id: 'names', title: 'Names and IDs', description: 'Match each name to the identity document beside it.', icon: 'check' },
      { id: 'dates', title: 'Lease dates', description: 'Confirm the first and last day of the tenancy.', icon: 'check' },
      { id: 'copies', title: 'A copy for everyone', description: 'Share the final PDF with both parties before printing.', icon: 'check' },
    ],
  }),
  section('pricing-banner-default', 'pricing', { cta: { label: 'Read the FAQ', href: '#faq' } }),
  section('faq-default', 'faq'),
  footer('JustEjari', '#top'),
]

const convert = [
  header('JustConvert', navigation, walkthrough),
  section('hero-split', 'top'),
  section('benefits-carousel', 'features'),
  section('statement-reveal', 'statement', {
    phrases: [
      { id: 'opening', text: 'When you land in a new country,' },
      { id: 'closing', text: 'the numbers should already make sense.', accent: true },
    ],
  }),
  section('benefits-showcase', 'trip'),
  section('how-it-works-default', 'how-it-works'),
  section('value-summary', 'numbers'),
  section('story-default', 'story', {
    title: 'A call across three cities.',
    body: 'I used to check three clocks before calling home. By the time I had worked out the difference, I’d forgotten which day it was at the other end.\n\nI wanted to pick a time here and see what that meant for everyone else. That became the starting point for the world clock.',
    media: { src: coast, alt: 'A sailboat passing a sunlit coastal village' },
  }),
  section('faq-default', 'faq', {
    subtitle: 'Using the converters on a trip.',
    items: [
      { id: 'money', question: 'Can I compare several currencies?', answer: 'Enter an amount once to see the equivalent in each of your selected currencies.' },
      { id: 'places', question: 'How do I compare cities?', answer: 'Open the world clock and add the places you want to compare.' },
      { id: 'call', question: 'Can I plan a call for next week?', answer: 'Choose a date and time in one city. The other clocks show the corresponding local times.' },
      { id: 'tools', question: 'Where are the unit converters?', answer: 'Open the converter picker to switch between distance, temperature, weight and more.' },
      { id: 'flight', question: 'What happens in airplane mode?', answer: 'Currency conversions use the last rates saved on your device.' },
      { id: 'rates', question: 'Why is the amount on my card different?', answer: 'Reference rates can differ from the rate and fees applied by your card issuer.' },
    ],
  }),
  section('pricing-banner-default', 'explore', {
    title: 'See the screens in action.',
    subtitle: 'Select a headline to switch between currencies, time zones and units.',
    cta: { label: 'Explore the app', href: '#top' },
  }),
  footer('JustConvert', '#top'),
]

const gallery = { label: 'Back to gallery', href: '/gallery' }
function supportingPage(content) {
  return [header('Just Sections', undefined, gallery), content, footer('Just Sections', '/gallery')]
}

const internalLinks = { 'privacy-policy.md': '/demo/privacy', 'terms-of-service.md': '/demo/terms' }
const terms = section('legal-document-default', 'terms', {
  header: { title: 'Terms', description: 'Sample terms for the Just Sections preview.' },
  content: getSection('legal-document-default').examples[0].props.content
    .replace('section 10 of the ', 'the ').replace('privacy-policy.md#data-rights', 'privacy-policy.md'),
  internalLinks,
})
const privacy = section('legal-document-default', 'privacy', {
  header: { title: 'Privacy', description: 'Sample privacy policy for the Just Sections preview.' },
  content: getSection('legal-document-default').fixtures.find(f => f.id === 'tables').props.content,
  banner: { src: coast, alt: '' },
  internalLinks,
})

export const demoPages = {
  justejari: ejari,
  justconvert: convert,
  terms: supportingPage(terms),
  privacy: supportingPage(privacy),
  '404': supportingPage(section('not-found-default', 'missing', {
    banner: { src: terrace, alt: '' },
    links: [
      { id: 'cover', label: 'JustEjari', href: '/demo/justejari' },
      { id: 'split', label: 'JustConvert', href: '/demo/justconvert' },
      { id: 'gallery', ...gallery },
    ],
  })),
}
