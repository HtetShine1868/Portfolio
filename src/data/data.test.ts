import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { hackathons } from './achievements'
import { journeyStages } from './journey'
import { findProject, nextProject, projects } from './projects'
import { projectSkills, skillCategories } from './skills'

const skillNames = new Set(skillCategories.flatMap((category) => category.skills.map((skill) => skill.name)))

describe('portfolio data', () => {
  it('has five projects with unique slugs, in order', () => {
    expect(projects.map((project) => project.number)).toEqual(['01', '02', '03', '04', '05'])
    expect(new Set(projects.map((project) => project.slug)).size).toBe(5)
  })

  it('points every screenshot at a file that exists', () => {
    for (const shot of projects.flatMap((project) => project.screenshots)) {
      expect(existsSync(resolve('public', `.${shot.src}`)), shot.src).toBe(true)
    }
  })

  it('only connects projects to listed skills', () => {
    for (const used of Object.values(projectSkills)) {
      for (const name of used) expect(skillNames.has(name), name).toBe(true)
    }
  })

  it('only references real projects', () => {
    const references = [
      ...journeyStages.flatMap((stage) => stage.projects),
      ...hackathons.flatMap((item) => (item.projectSlug ? [item.projectSlug] : [])),
    ]
    for (const slug of references) expect(findProject(slug), slug).toBeDefined()
  })

  it('loops from the last project back to the first', () => {
    expect(nextProject('rentease').slug).toBe('ecommerce-platform')
  })
})
