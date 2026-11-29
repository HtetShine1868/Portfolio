import type { NavItem, Profile } from '@/types'

/**
 * Your public details. Fill in the empty strings and the matching
 * "not added yet" states disappear from the site automatically.
 */
export const profile: Profile = {
  firstName: 'Htet Aung',
  lastName: 'Shine',
  monogram: 'HAS',
  // Change or remove if this is not true right now.
  status: 'Open to opportunities',
  statement: 'I build digital experiences through code & creativity.',
  roles: ['Full-Stack Developer', 'AI Enthusiast', 'Problem Solver'],
  email: '',
  github: 'https://github.com/HtetShine1868',
  linkedin: '',
  // Put the file in /public (for example public/cv.pdf) and set this to '/cv.pdf'.
  cvUrl: '',
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]
