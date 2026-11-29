export type SectionId = 'home' | 'about' | 'work' | 'skills' | 'journey' | 'contact'

export interface NavItem {
  id: SectionId
  label: string
}

export interface Profile {
  firstName: string
  lastName: string
  monogram: string
  status: string
  statement: string
  roles: string[]
  /** Empty strings mean "not provided yet"; the UI shows a clear pending state. */
  email: string
  github: string
  linkedin: string
  cvUrl: string
}

export type SkillCategoryId = 'frontend' | 'backend' | 'database' | 'tools' | 'engineering' | 'ai'

export interface Skill {
  name: string
  /** Key into the icon registry. Concepts without a brand mark use a neutral glyph. */
  icon: string
}

export interface SkillCategory {
  id: SkillCategoryId
  title: string
  note: string
  skills: Skill[]
}

export type ProjectSlug = 'ecommerce-platform' | 'mira-ai' | 'skillhub' | 'rentease'

export type ShowcaseVariant = 'phones' | 'screens' | 'roles'

export interface Detail {
  title: string
  detail: string
}

export interface ArchitectureTier {
  title: string
  nodes: Array<{ name: string; note?: string; pending?: boolean }>
}

export interface Architecture {
  summary: string
  tiers: ArchitectureTier[]
  /** An ordered request path through the system. */
  flowTitle: string
  flow: Detail[]
  /** Where the information came from, so claims can be traced. */
  source: string
}

export interface Screenshot {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  kind: 'screen' | 'phone' | 'diagram'
}

export interface ExternalLink {
  label: string
  url: string
}

export interface Project {
  slug: ProjectSlug
  number: string
  name: string
  category: string
  variant: ShowcaseVariant
  summary: string
  problem: string
  solution: string
  stack: string[]
  features: string[]
  highlights?: string[]
  achievement?: string
  team?: string
  architecture: Architecture
  technologies: Array<{ group: string; items: string[] }>
  challenges: Detail[]
  decisions: Detail[]
  /** Evidence from testing, only when it is documented. */
  verification?: string[]
  screenshots: Screenshot[]
  /** Empty means the author has not written them yet. */
  lessons: string[]
  limitations: string[]
  repositories: ExternalLink[]
  demoUrl: string
}

export interface Hackathon {
  event: string
  result: string
  detail?: string
  projectSlug?: ProjectSlug
}

export interface Education {
  school: string
  detail: string
}

export interface JourneyStage {
  title: string
  description: string
  projects: ProjectSlug[]
}

export interface ContactFields {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>
