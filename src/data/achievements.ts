import type { Achievement } from '@/types'

/**
 * Only facts found in the brief or your project files. No dates were supplied,
 * so none are shown. Confirm the event details before publishing.
 */
export const achievements: Achievement[] = [
  {
    title: 'Mira AI',
    context: 'Second Prize',
    description: 'An AI security assistant that looks at a suspicious screen and explains the risk in plain language.',
    projectSlug: 'mira-ai',
    mark: { value: '2nd', label: 'prize' },
  },
  {
    title: 'UIT Innovation Hackathon 2026',
    context: 'Team leader, Group B',
    description: 'Led an eight-person team across design, AI, front end, back end, business and research to present Mira AI.',
    projectSlug: 'mira-ai',
  },
  {
    title: 'RentEase',
    context: 'University project, team leader',
    description: 'Led a five-person team building a rental, food and laundry service platform with separate roles for each side.',
    projectSlug: 'rentease',
  },
  {
    title: 'SkillHub',
    context: 'University team project, Semester VI',
    description: 'A career-guided learning platform built as a group, from skill checks to certificates and peer projects.',
    projectSlug: 'skillhub',
  },
  {
    title: 'E-commerce platform',
    context: 'Technical project',
    description: 'Hardened a storefront against double orders, overselling, stale admin edits and account takeover.',
    projectSlug: 'ecommerce-platform',
  },
]
