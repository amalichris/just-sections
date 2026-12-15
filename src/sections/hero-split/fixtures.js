import fixtureMedia from '../fixtureMedia'

const portrait = { id: 'list', media: fixtureMedia('Lists', { variant: 'screen', width: 400, height: 858 }) }
const wide = { id: 'board', shape: 'wide', media: fixtureMedia('Board', { variant: 'screen', width: 800, height: 574 }) }
const minimal = {
  wordmark: 'Notebook',
  painting: fixtureMedia('Backdrop', { variant: 'photo' }),
  description: 'A list of ideas and a planning board.',
  lines: [
    { id: 'capture', label: 'Ideas.', screens: [portrait] },
    { id: 'plan', label: 'Plans.', screens: [wide] },
  ],
  accent: 'In sync.',
}

export default [
  { id: 'default', label: 'Default', props: {
    ...minimal,
    lines: [
      { id: 'capture', label: 'Ideas.', screens: [{ ...portrait, tap: [60, 38] }] },
      minimal.lines[1],
    ],
    note: 'Collect thoughts and turn them into a plan.',
    action: { href: '#details', label: 'Explore the board' },
  } },
  { id: 'minimal', label: 'Minimal', props: minimal },
  ...minimal.lines.map(line => ({
    id: line.screens[0].shape ?? 'portrait', label: line.label,
    props: { ...minimal, lines: [line] },
  })),
  { id: 'invalid', label: 'No screens', props: { ...minimal, lines: [] }, expectsNothing: true },
]
