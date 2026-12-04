// Homepage comparison (Compare.jsx), redesigned 4 Dec 2026 at the owner's
// request: three cards with yes / no / partly marks instead of a text table.
// General, fair points only: no prices, no statistics, no named competitors.
// mark: 'yes' | 'no' | 'part'

export const COMPARE_POINTS = [
  'A full team on your project',
  'Website, design, SEO and AI in one place',
  'Talk directly to the people doing the work',
  'Work carries on when someone is away',
  'Help after launch from the same team',
  'Quick decisions, no long approval chain',
]

export const COMPARE_OPTIONS = [
  {
    id: 'freelancer',
    icon: 'User',
    name: 'Freelancer',
    bestFor: 'Good for small one-time tasks',
    marks: ['no', 'no', 'yes', 'no', 'part', 'yes'],
  },
  {
    id: 'us',
    icon: 'UsersThree',
    name: 'Coding Media',
    bestFor: 'For businesses that want one partner for their website and marketing',
    marks: ['yes', 'yes', 'yes', 'yes', 'yes', 'yes'],
    highlight: true,
  },
  {
    id: 'agency',
    icon: 'Buildings',
    name: 'Large agency',
    bestFor: 'Good for large companies with big in-house teams',
    marks: ['yes', 'part', 'no', 'yes', 'part', 'no'],
  },
]
