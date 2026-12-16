import painting from './media/bay.webp'
import coast from './media/coast.webp'
import iphoneCurrency from './media/hero-split/iphone-currency.webp'
import iphoneConverters from './media/hero-split/iphone-converters.webp'
import duoCurrency from './media/hero-split/duo-currency.webp'
import duoWorldClock from './media/hero-split/duo-world-clock.webp'
import duoSetTime from './media/hero-split/duo-set-time.webp'
import duoTimeResults from './media/hero-split/duo-time-results.webp'
import dubai from './media/creek.webp'
import terrace from './media/terrace.webp'
import currency from './media/currency-media.webp'
import clock from './media/world-clock-media.webp'
import units from './media/all-converters-media.webp'
import badge from './media/appstore-badge.svg'

export const artwork = [
  { src: painting, label: 'Open bay' },
  { src: coast, label: 'Pine coast' },
  { src: dubai, label: 'Dubai Creek' },
  { src: terrace, label: 'Terrace' },
]

const split = {
  wordmark: 'JustConvert',
  painting: { src: painting, alt: '' },
  description: 'JustConvert on iPhone and iPhone Duo showing currency conversion, world clocks and units.',
  lines: [
    { id: 'currency', label: 'Currency.', screens: [
      { id: 'money', media: { src: iphoneCurrency, alt: '' } },
      { id: 'money-wide', shape: 'wide', media: { src: duoCurrency, alt: '' } },
    ] },
    { id: 'time', label: 'Time zones.', screens: [
      { id: 'clock', shape: 'wide', media: { src: duoWorldClock, alt: '' }, tap: [71.5, 59.4] },
      { id: 'set', shape: 'wide', media: { src: duoSetTime, alt: '' }, tap: [71, 88] },
      { id: 'results', shape: 'wide', media: { src: duoTimeResults, alt: '' } },
    ] },
    { id: 'units', label: 'Units.', screens: [
      { id: 'converters', media: { src: iphoneConverters, alt: '' } },
    ] },
  ],
  accent: 'One app.',
}

// These are gallery examples only. Keep the original QA inputs untouched.
const features = [
  ['currency', 'Currency conversion', 'See one amount in all your currencies at once.', 'chianti', currency],
  ['time', 'World clock', 'Choose a time in one city and see it in the others.', 'sky', clock],
  ['units', 'Everyday units', 'Switch between length, weight, volume and temperature.', 'cypress', units],
].map(([id, title, description, mediaBackdrop, src]) => ({
  id, title, description, mediaBackdrop, media: { src, alt: title },
}))

const featureProps = { title: 'One app for the whole trip.', items: features }
const featured = {
  'hero-split': split,
  'hero-default': {
    title: 'Dubai tenancy contracts.\nOne workflow.',
    subtitle: 'Collect details, review the terms and prepare your contract from your phone.',
    layout: 'optical-cover', backdrop: 'painted', background: { src: dubai, alt: '' },
  },
  'benefits-carousel': {
    ...featureProps, title: 'Your everyday converters.',
    items: features.map(({ id, title, description, media }, i) => ({
      id, title, description, media, mediaBackdropImage: { src: [coast, dubai, terrace][i], alt: '' },
    })),
  },
  'benefits-default': {
    title: 'From first draft to handover.',
    items: [
      ['details', 'Collect the details', 'Invite both parties to fill in their own information.', dubai],
      ['review', 'Check the terms', 'Review the rent and payment dates together.', terrace],
      ['share', 'Share the contract', 'Send the finished PDF to everyone involved.', coast],
    ].map(([id, title, description, src]) => ({ id, title, description, media: { src, alt: '' } })),
  },
  'benefits-showcase': {
    ...featureProps,
    title: 'From takeoff to touchdown.',
    items: [
      ...features.map((item, index) => ({
        ...item, mediaHeadline: ['Paying abroad', 'Calling home', 'Packing light'][index],
      })),
      { id: 'compare', title: 'Compare rates', description: 'Check the same price across currencies.',
        mediaHeadline: 'Shopping abroad', mediaBackdrop: 'sunflower', media: { src: iphoneCurrency, alt: 'Currency comparison' } },
      { id: 'meeting', title: 'Meeting planner', description: 'Find an hour that works in both cities.',
        mediaHeadline: 'Planning a call', mediaBackdrop: 'charcoal', media: { src: duoTimeResults, alt: 'Local meeting times' } },
      { id: 'tools', title: 'Converter picker', description: 'Choose a tool for your next calculation.',
        mediaHeadline: 'Switching tools', mediaBackdrop: 'sky', media: { src: iphoneConverters, alt: 'Converter list' } },
    ],
  },
  'how-it-works-default': {
    title: 'Plan a call across time zones.',
    steps: [
      ['places', 'Choose your cities', 'Add the places where your team works.', duoWorldClock],
      ['pick', 'Pick a time', 'Choose the date and time in your city.', duoSetTime],
      ['compare', 'Check the local times', 'See when the meeting falls for everyone.', duoTimeResults],
    ].map(([id, title, description, src]) => ({ id, title, description, media: { src, alt: title, width: 1280, height: 901 }, mediaBackdrop: 'sky' })),
  },
  'value-summary': {
    title: 'A world of numbers.',
    items: [
      { id: 'rates', value: '120', label: 'Currencies', description: 'Daily reference rates' },
      { id: 'places', value: '588', label: 'Cities', description: 'Local times around the world' },
      { id: 'tools', value: '7', label: 'Converters', description: 'From distance to temperature' },
    ],
  },
  'benefits-list': {
    title: 'Everything in one place.',
    items: features.map(({ id, title, description }) => ({ id, title, description, icon: 'check' })),
  },
  'statement-reveal': {
    phrases: [
      { id: 'opening', text: 'We spend a day with your team to see what slows you down.' },
      { id: 'closing', text: 'Then we build the fix together.', accent: true },
    ],
  },
}

function exampleProps(type, fixture) {
  const { props } = fixture
  const result = { ...props }
  delete result.eyebrow
  if (props.brand) result.brand = { ...props.brand, label: 'JustEjari' }
  if (props.productName) result.productName = 'JustEjari'
  if (props.banner) result.banner = { src: dubai, alt: '' }
  if (props.background) result.background = { src: dubai, alt: '' }
  if (props.cta?.badge) result.cta = { ...props.cta, badge: { src: badge, alt: 'Download on the App Store' } }
  if (props.signature) result.signature = { name: props.signature.name, role: props.signature.role }
  if (props.media) result.media = { src: terrace, alt: 'Keys and a notebook on a sunlit terrace' }
  if (type === 'how-we-can-help') {
    result.chapters = props.chapters.map((chapter, index) => ({
      ...chapter, media: { src: [terrace, dubai, coast][index], alt: '' },
    }))
  }
  if (type === 'faq-default') {
    result.items = [
      ...props.items,
      { id: 'check', question: 'What should I review before signing?', answer: 'Check the names, property details, lease dates, rent and payment schedule.' },
      { id: 'share', question: 'How do I share a draft?', answer: 'Download the PDF and send it to the other party for review.' },
      { id: 'print', question: 'Can I print a copy?', answer: 'Open the PDF on your phone or computer and choose Print.' },
      { id: 'copies', question: 'Where should I keep the signed copy?', answer: 'Save a copy with your tenancy records and give one to everyone who signed.' },
    ]
  }
  if (type === 'legal-document-default') {
    result.header = { title: 'Terms', description: 'The terms that apply when you use Acme and its services.' }
    result.banner = { src: dubai, alt: '' }
    result.bannerFocal = '45%'
  }
  if (type === 'not-found-default') {
    result.title = 'This address is off the map.'
    result.bannerFocal = '55%'
    result.links = [
      { id: 'home', label: 'Home', href: '/' },
      { id: 'calculator', label: 'Move-in cost calculator', href: '/move-in-costs' },
    ]
  }
  return result
}

const names = {
  'hero-split': 'Device sequence',
  'hero-default': 'Painted cover',
  'benefits-carousel': 'Illustrated tabs',
  'benefits-default': 'Illustrated grid',
  'benefits-showcase': 'Colour panels',
  'benefits-list': 'Checklist',
  'how-it-works-default': 'Guided screens',
  'how-it-works-list': 'Steps beside artwork',
  'story-default': 'Signed story with artwork',
  'statement-reveal': 'Part of your team',
  'how-we-can-help': 'Illustrated chapters',
  'value-summary': 'Three metrics',
  'pricing-banner-default': 'Full-width offer',
  'faq-default': 'Sticky introduction',
  'header-default': 'Sticky navigation',
  'footer-default': 'Legal links',
  'move-in-calculator': 'Rent and fees',
  'legal-document-default': 'Painted document header',
  'not-found-default': 'Illustrated 404',
}

// Only distinct compositions belong in the picker. Optional content lives in Fields.
export function examplesFor(type, fixtures) {
  const base = fixtures.find(f => f.id === 'default') ?? fixtures.find(f => !f.expectsNothing)
  if (!base) return []
  const props = featured[type] ?? exampleProps(type, base)
  const examples = [{ id: 'default', label: `${names[type] ?? type} - default`, props }]

  function include(id, label) {
    const fixture = fixtures.find(f => f.id === id)
    examples.push({ id, label, props: exampleProps(type, fixture) })
  }

  if (type === 'hero-default') {
    examples.push({ id: 'badge-cta', label: 'Device and download', props: {
      title: 'Your currencies, side by side.',
      subtitle: 'Enter an amount once and see it in all your currencies.',
      background: { src: painting, alt: '' },
      media: { src: iphoneCurrency, alt: 'Currency conversion' },
      cta: { label: 'Download on the App Store', href: '#download', badge: { src: badge, alt: 'Download on the App Store' } },
    } })
    include('editorial', 'Editorial banner')
  }
  if (type === 'benefits-carousel') {
    examples.push({ id: 'mobile-rail', label: 'Colour cards with mobile rail', props: {
      ...featureProps, layoutOnMobile: 'rail',
    } }, { id: 'unframed', label: 'Unframed screens', props: {
      ...featureProps, presentation: 'unframed',
      items: features.map(({ id, title, description, media }) => ({ id, title, description, media })),
    } })
  }
  if (type === 'benefits-showcase') {
    examples.push({ id: 'photographic-fields', label: 'Illustrated panels', props: {
      ...props,
      items: featured['benefits-carousel'].items.map((item, i) => ({
        ...item, mediaHeadline: props.items[i].mediaHeadline,
      })),
    } })
  }
  if (type === 'benefits-list') include('color-panels', 'Colour panels')
  if (type === 'pricing-banner-default') {
    include('card-frame', 'Download card')
    include('pay-as-you-go', 'Pay-as-you-go breakdown')
  }
  return examples
}
