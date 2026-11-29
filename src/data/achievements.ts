import type { Education, Hackathon } from '@/types'

/** Total hackathons joined, including the ones not listed by name below. */
export const hackathonCount = 5

/** No years or project names beyond what was supplied. Add them here when you want them shown. */
export const hackathons: Hackathon[] = [
  {
    event: 'UIT Innovation Hackathon 2026',
    result: 'Second Prize',
    detail: 'Built Mira AI, an assistant that explains whether a suspicious screen is a scam. I led Group B, a team of eight.',
    projectSlug: 'mira-ai',
  },
  {
    event: 'NASA hackathon',
    result: 'Global Nominee and Honorable Mention',
  },
  {
    event: 'Cursor Hackathon, and others',
    result: 'Finalist',
    detail: 'Built SaveBite at the Cursor Hackathon: AI food discovery that helps cut food waste.',
    projectSlug: 'savebite',
  },
]

/** Shown on the first screen. Keep each one short. */
export const heroHighlights = [
  { title: 'Second Prize', detail: 'UIT Innovation Hackathon 2026' },
  { title: 'Global Nominee', detail: 'NASA hackathon, with Honorable Mention' },
  { title: `${hackathonCount} hackathons`, detail: 'Finalist in Cursor and others' },
  { title: 'UIT', detail: 'University of Information Technology' },
]

export const education: Education = {
  school: 'University of Information Technology',
  detail: 'Where SkillHub and RentEase were built as team projects. I led the five-person RentEase team.',
}
