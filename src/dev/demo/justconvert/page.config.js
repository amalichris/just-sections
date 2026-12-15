// Dev-only snapshot of JustConvert's page config, for exercising sections
// against real content. The live version lives in
// `justconvert/web/src/pages/justconvert/page.config.js` and is the source of
// truth — this copy will drift, which is fine; see `DemoPage.jsx`.
import painting from './assets/hero-split/painting-sea.webp'
import iphoneCurrency from './assets/hero-split/iphone-currency.webp'
import iphoneConverters from './assets/hero-split/iphone-converters.webp'
import duoCurrency from './assets/hero-split/duo-currency.webp'
import duoWorldClock from './assets/hero-split/duo-world-clock.webp'
import duoSetTime from './assets/hero-split/duo-set-time.webp'
import duoTimeResults from './assets/hero-split/duo-time-results.webp'
import appStoreBadge from './assets/appstore-badge.svg'

// Process-story media, supplied by the dev-only JustConvert snapshot.
import currencyMedia from './assets/currency-media.webp'
import worldClockMedia from './assets/world-clock-media.webp'
import allConvertersMedia from './assets/all-converters-media.webp'
import { PRODUCT_NAME, APP_STORE_URL, APP_STORE_BADGE_ALT } from './chrome'

const appStoreCta = {
  label: 'Download on the App Store',
  href: APP_STORE_URL,
  target: '_blank',
  badge: { src: appStoreBadge, alt: APP_STORE_BADGE_ALT, width: 120, height: 40 },
}

export default {
  sections: [
    {
      type: 'header-default',
      slot: 'header',
      props: {
        brand: { label: PRODUCT_NAME, href: '#top' },
        navigation: [
          { label: 'The App', targetId: 'app-features' },
          { label: 'FAQ', targetId: 'faq' },
        ],
        cta: appStoreCta,
      },
    },
    {
      type: 'hero-split',
      id: 'top',
      props: {
        wordmark: PRODUCT_NAME,
        painting: { src: painting, alt: '', width: 1122, height: 1402 },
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
      },
    },
    {
      type: 'value-summary',
      id: 'at-a-glance',
      props: {
        title: 'Currency, time, and everyday units.',
        items: [
          { id: 'currencies', value: '120', label: 'Currencies', description: 'Reference rates refresh once a day.' },
          { id: 'cities', value: '588', label: 'Cities', description: 'Time conversion works offline.' },
          { id: 'tools', value: '7', label: 'Converters', description: 'All included with every plan.' },
        ],
      },
    },
    {
      type: 'how-it-works-default',
      id: 'app-features',
      props: {
        eyebrow: '',
        title: 'Everything you need to convert.',
        subtitle:
          '',
        stepNumberStyle: 'hidden',
        steps: [
          {
            id: 'currency',
            title: 'Currency conversion /n 120 currencies. One amount, all your currencies.',
            description:
              'Add the currencies you use daily and see every conversion at once. Rates refresh daily and stay available offline.',
            media: {
              src: currencyMedia,
              alt: 'JustConvert currency conversion interface',
              width: 1080,
              height: 1440,
            },
            mediaBackdrop: 'chianti',
          },
          {
            id: 'time',
            title: 'World time /n Your places, side by side.',
            description:
              'Add the cities that matter to you, compare local times, and move through the day to find the right time across time zones.',
            media: {
              src: worldClockMedia,
              alt: 'JustConvert world time interface',
              width: 1080,
              height: 1440,
            },
            mediaBackdrop: 'sky',
          },
          {
            id: 'units',
            title: 'Everyday units /n The conversions you actually use.',
            description:
              'Convert weight, distance, temperature, area, and speed - instantly and entirely on-device.',
            media: {
              src: allConvertersMedia,
              alt: 'JustConvert everyday units interface',
              width: 1080,
              height: 1440,
            },
            mediaBackdrop: 'cypress',
            mediaVerticalAlignment: 'top',
          },
        ],
      },
    },
    {
      type: 'benefits-list',
      id: 'everyday-benefits',
      props: {
        title: 'The conversions you actually use.',
        items: [
          { id: 'currency', title: 'Currency conversion', description: 'Convert prices in the currencies you use most, with daily reference rates that stay available offline for 24 hours.', icon: 'check' },
          { id: 'time', title: 'World time', description: 'Add the cities that matter to you, compare local times, and move through the day to find the right time across time zones.' },
          { id: 'units', title: 'Everyday units', description: 'Convert weight, distance, temperature, area, and speed - instantly and entirely on-device.' },
        ],
      },
    },
    {
      type: 'pricing-banner-default',
      id: 'pricing',
      props: {
        eyebrow: '',
        title: 'Made to do one job well.',
        subtitle: 'No ads. No accounts. No tracking.',
        frame: 'card',
        cta: appStoreCta,
      },
    },
    {
      type: 'faq-default',
      id: 'faq',
      props: {
        title: 'Questions answered',
        items: [
          {
            id: 'what-is-justconvert',
            question: 'What is JustConvert?',
            answer:
              'JustConvert is an iPhone app for currency, time, and everyday unit conversion.\n\nConvert prices, compare times across cities, and convert weight, distance, temperature, area, and speed.',
          },
          {
            id: 'supported-currencies',
            question: 'Which currencies are supported?',
            answer:
              'JustConvert supports 120 currencies. Search by name, currency code, or alias, then keep the ones you use most close at hand.',
          },
          {
            id: 'supported-cities-and-time-zones',
            question: 'Which cities and time zones are supported?',
            answer:
              'JustConvert includes 588 cities across time zones. Search by city, country, country code, or supported abbreviation, then save the cities you use. Time conversion works offline.',
          },
          {
            id: 'offline',
            question: 'Can I use it without an internet connection?',
            answer:
              'Yes. Weight, distance, temperature, area, speed, and time conversion work offline.\n\nCurrency rates need a connection to refresh, then stay cached on your iPhone for 24 hours. If a refresh fails, the last available rates can still be used.',
          },
          {
            id: 'rate-updates',
            question: 'How often do the currency rates update?',
            answer:
              'Once a day. JustConvert is for everyday conversions, not trading. The rates are reference rates, so your bank or exchange may use a different rate.',
          },
          {
            id: 'payment-options',
            question: 'What are my payment options?',
            answer:
              'Choose between Monthly, Yearly or Lifetime. Every plan includes all seven converters. Monthly and Yearly renew through Apple. Lifetime is one-time purchase.',
          },
          {
            id: 'paid-access',
            question: 'Why do I have to pay before I can use it?',
            answer:
              'JustConvert is paid access so it can stay calm, minimal, and distraction-free. It does the job you opened it for: convert currency, time, and everyday units.\n\nYou pay for the product. No ads. No personalized advertising profile. No engagement prompts.',
          },
          {
            id: 'data',
            question: 'What happens to my data?',
            answer:
              'We respect your privacy. We do not track you or build a personalized advertising profile. We only collect anonymized usage data to improve the app. Read the [Privacy Policy](/privacy) for the full detail.',
          },
          {
            id: 'permissions',
            question: 'Do I need to sign up or give JustConvert access to my phone?',
            answer:
              'No sign-up or account needed. JustConvert does not ask for access to your camera, location, contacts, photos, microphone, or notifications. It uses the internet to refresh currency rates, check a purchase, and send limited usage data to improve the app.',
          },
          {
            id: 'restore-purchase',
            question: 'I bought JustConvert. How do I restore it on a new iPhone?',
            answer:
              'Open JustConvert and choose Restore on the paywall. Use the same Apple account you used for the purchase.',
          },
          {
            id: 'refund',
            question: 'I want a refund. What do I do?',
            answer:
              'Apple handles JustConvert refunds. Request one at [reportaproblem.apple.com](https://reportaproblem.apple.com/).',
          },
          {
            id: 'feature-request',
            question: 'I need a currency or feature. Can I ask?',
            answer:
              'Yes. Email us at [hello@getjustconvert.com](mailto:hello@getjustconvert.com?subject=New%20feature%20request) and tell us what you need.',
          },
        ],
      },
    },
    {
      type: 'footer-default',
      slot: 'footer',
      props: {
        productName: PRODUCT_NAME,
        privacyHref: '/privacy',
        termsHref: '/terms',
        surface: 'parchment',
      },
    },
  ],
}
