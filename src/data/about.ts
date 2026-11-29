import type { Detail } from '@/types'

/**
 * DRAFT COPY. These paragraphs only state what your project files show.
 * Rewrite them in your own voice, and add the personal parts only you know.
 */
export const about = {
  headline: ['Curious by nature.', 'Built through code.'],
  lead: 'I study computing at the University of Information Technology, and I learn most by building whole systems: the screen a person touches, the API behind it, and the database that has to stay correct.',
  story: [
    'My projects so far include a storefront with a transaction-safe checkout, an AI safety companion that explains scams in Burmese and English, a career-guided learning platform and a rental and services marketplace. Several were built in teams.',
    'My interests sit where those meet: back-end engineering, interfaces that feel considered, and AI used for something a person can actually understand.',
  ],
  keywords: ['Engineering', 'Creativity', 'Problem solving', 'Artificial intelligence', 'Innovation'],
  /** How I approach problems. Each one is visible in the linked work. */
  principles: [
    {
      title: 'Make the bad day boring',
      detail: 'Two buyers, one item left. A double click on "Place order". I design for those moments first, so the failure is a clear message instead of corrupt data.',
    },
    {
      title: 'Degrade, don’t break',
      detail: 'When a cache or an AI service is unavailable, the product should still do the most useful thing it can, and say what it cannot do.',
    },
    {
      title: 'Say what isn’t built',
      detail: 'Good documentation lists the gaps as plainly as the features. It is how a team knows what to trust.',
    },
  ] satisfies Detail[],
}
