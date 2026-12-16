import fixtureMedia from '../fixtureMedia'

const chapters = [
  { id: 'tenant', title: 'For tenants', description: 'Check the rent, payment dates and deposit together before you sign.', media: fixtureMedia('Tenant', { variant: 'photo' }) },
  { id: 'owner', title: 'For landlords', description: 'Set out the payment schedule and share a draft with your tenant.', media: fixtureMedia('Landlord', { variant: 'photo' }) },
  { id: 'agent', title: 'For agents', description: 'Prepare a clean copy for each party from the same set of details.', media: fixtureMedia('Agent', { variant: 'photo' }) },
]
const title = 'How we can help'

export default [
  {
    id: 'default', label: 'Illustrated chapters',
    props: {
      title, eyebrow: 'Rental contracts',
      chapters: chapters.map((chapter, i) => ({
        ...chapter,
        tags: [['Rent', 'Deposit'], ['Payment dates', 'Cheques'], ['Drafts', 'PDF copies']][i]
          .map(label => ({ id: label, label })),
      })),
    },
  },
  { id: 'minimal', label: 'Two chapters', props: { title, chapters: chapters.slice(0, 2) } },
  { id: 'invalid', label: 'Missing image', expectsNothing: true, props: { title, chapters: [chapters[0], { ...chapters[1], media: null }] } },
]
