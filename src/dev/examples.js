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

const featureProps = { eyebrow: 'JustConvert', title: 'One app for the whole trip.', items: features }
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
    eyebrow: 'JustEjari', title: 'From first draft to handover.',
    items: [
      ['details', 'Collect the details', 'Invite both parties to fill in their own information.', dubai],
      ['review', 'Check the terms', 'Review the rent and payment dates together.', terrace],
      ['share', 'Share the contract', 'Send the finished PDF to everyone involved.', coast],
    ].map(([id, title, description, src]) => ({ id, title, description, media: { src, alt: '' } })),
  },
  'benefits-showcase': {
    ...featureProps,
    title: 'From takeoff to touchdown.',
    items: features.map((item, index) => ({
      ...item, mediaHeadline: ['Paying abroad', 'Calling home', 'Packing light'][index],
    })),
  },
  'how-it-works-default': {
    eyebrow: 'How it works', title: 'Plan a call across time zones.',
    steps: [
      ['places', 'Choose your cities', 'Add the places where your team works.', duoWorldClock],
      ['pick', 'Pick a time', 'Choose the date and time in your city.', duoSetTime],
      ['compare', 'Check the local times', 'See when the meeting falls for everyone.', duoTimeResults],
    ].map(([id, title, description, src]) => ({ id, title, description, media: { src, alt: title }, mediaBackdrop: 'sky' })),
  },
  'value-summary': {
    eyebrow: 'JustConvert', title: 'A world of numbers.',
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
      { id: 'opening', text: 'When you land in a new country,' },
      { id: 'closing', text: 'the numbers should already make sense.', accent: true },
    ],
  },
}

function exampleProps(type, fixture) {
  const { props } = fixture
  const result = { ...props }
  if (props.brand) result.brand = { ...props.brand, label: 'JustEjari' }
  if (props.productName) result.productName = 'JustEjari'
  if (props.banner) result.banner = { src: dubai, alt: '' }
  if (props.background) result.background = { src: dubai, alt: '' }
  if (props.cta?.badge) result.cta = { ...props.cta, badge: { src: badge, alt: 'Download on the App Store' } }
  if (type === 'hero-default' && props.media) {
    result.title = 'Your currencies, side by side.'
    result.subtitle = 'Enter an amount once and see it in all your currencies.'
    result.background = { src: painting, alt: '' }
  }
  if (type === 'hero-default' && fixture.id === 'no-media') {
    result.subtitle = 'Collect the details and prepare your tenancy contract from your phone.'
  }
  if (props.signature) result.signature = { name: props.signature.name, role: props.signature.role }
  if (props.media) {
    result.media = type === 'hero-default'
      ? { src: iphoneCurrency, alt: 'Currency conversion' }
      : { src: terrace, alt: 'Keys and a notebook on a sunlit terrace' }
  }
  return result
}

export function examplesFor(type, fixtures) {
  const examples = fixtures
    .filter(f => !f.expectsNothing && !/^(long-|max-items)/.test(f.id))
    .map(f => {
      const props = exampleProps(type, f)
      if (f.id === 'default') {
        if (featured[type]) return { id: f.id, label: 'Default', props: featured[type] }
        if (type === 'not-found-default') props.title = 'This address is off the map.'
      }
      if (type === 'hero-split') {
        props.painting = split.painting
        props.lines = split.lines.slice(0, 2)
        if (f.id === 'wide') props.lines = [split.lines[1]]
        if (f.id === 'portrait') props.lines = [split.lines[2]]
        Object.assign(props, { wordmark: split.wordmark, accent: split.accent, description: split.description })
        return { id: f.id, label: f.id === 'wide' ? 'Wide screens' : f.id === 'portrait' ? 'Portrait screen' : 'Minimal', props }
      }
      if (type === 'benefits-carousel' && f.id === 'mobile-rail') props.items = features
      if (type === 'benefits-carousel' && f.id === 'pill-labels') props.items = props.items.slice(0, 4)
      if (type === 'hero-default' && f.id === 'responsive-media') {
        return { id: f.id, label: 'Device and backdrop', props }
      }
      if (type === 'benefits-carousel' && f.id === 'photo-backdrops') {
        props.title = 'Take it with you.'
        props.items = features.map(({ id, title, description }, index) => ({
          id, title, description, mediaBackdropImage: { src: [coast, dubai, terrace][index], alt: '' },
        }))
        return { id: f.id, label: f.label, props }
      }
      if (type === 'hero-default' && f.id === 'painted') {
        props.title = 'All your cities. One clock.'
        props.subtitle = 'Find a time that works in every time zone.'
        props.background = { src: painting, alt: '' }
      }
      for (const key of ['items', 'steps']) {
        if (!props[key]) continue
        props[key] = props[key].map((item, index) => {
          const next = { ...item }
          if (item.media) {
            next.media = item.mediaLayout === 'wide-screen'
              ? { src: duoCurrency, alt: 'Wide currency view' }
              : features[index % features.length].media
            delete next.mediaSources
          }
          if (item.media && (type === 'benefits-default' || type === 'how-it-works-default')) {
            next.media = { src: [dubai, terrace, coast, painting][index], alt: '' }
          }
          if (item.mediaBackdropImage) next.mediaBackdropImage = { src: [painting, terrace, dubai][index % 3], alt: '' }
          if (item.mediaOnMobile) next.mediaOnMobile = { src: iphoneCurrency, alt: 'Currency conversion' }
          return next
        })
      }
      return { id: f.id, label: f.label, props }
    })
  if (type === 'hero-split') {
    examples.push({ id: 'with-link', label: 'With supporting link', props: {
      ...split, note: 'See prices and local times side by side.',
      action: { label: 'Explore the app', href: '#features' },
    } })
  }
  return examples.sort((a, b) => Number(b.id === 'default') - Number(a.id === 'default'))
}
