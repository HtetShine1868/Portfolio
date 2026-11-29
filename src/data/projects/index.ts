import type { Project, ProjectSlug } from '@/types'
import { ecommerce } from './ecommerce'
import { mira } from './mira'
import { rentease } from './rentease'
import { savebite } from './savebite'
import { skillhub } from './skillhub'

export const projects: Project[] = [ecommerce, mira, savebite, skillhub, rentease]

export const findProject = (slug: string | undefined): Project | undefined =>
  projects.find((project) => project.slug === slug)

export const projectName = (slug: ProjectSlug): string => findProject(slug)?.name ?? slug

export const nextProject = (slug: ProjectSlug): Project => {
  const index = projects.findIndex((project) => project.slug === slug)
  return projects[(index + 1) % projects.length] as Project
}
