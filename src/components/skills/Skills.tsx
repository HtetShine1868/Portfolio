import { useState } from 'react'
import { RevealLines } from '@/components/ui/RevealLines'
import { projectName, projects } from '@/data/projects'
import { projectSkills, skillCategories } from '@/data/skills'
import type { ProjectSlug } from '@/types'
import { ProjectFilter } from './ProjectFilter'
import { SkillGroup } from './SkillGroup'

type Focus = { type: 'skill'; name: string } | { type: 'project'; slug: ProjectSlug } | null

const usedIn = (skill: string) => projects.filter((project) => projectSkills[project.slug].includes(skill)).map((p) => p.slug)

function describe(focus: Focus): string {
  if (!focus) return 'Pick a project to light up its stack, or a technology to see where I used it.'
  if (focus.type === 'project') return `Highlighted: what ${projectName(focus.slug)} is built with.`
  const slugs = usedIn(focus.name)
  if (!slugs.length) return `${focus.name} is part of the toolkit. No case study here lists it.`
  return `${focus.name} appears in ${new Intl.ListFormat('en').format(slugs.map(projectName))}.`
}

const same = (a: Focus, b: Focus) => JSON.stringify(a) === JSON.stringify(b)

export function Skills() {
  const [preview, setPreview] = useState<Focus>(null)
  const [pinned, setPinned] = useState<Focus>(null)
  const focus = preview ?? pinned
  const pin = (next: Focus) => setPinned((current) => (same(current, next) ? null : next))

  const litSkills = new Set(focus?.type === 'skill' ? [focus.name] : focus ? projectSkills[focus.slug] : [])
  const litProjects = new Set<ProjectSlug>(focus?.type === 'project' ? [focus.slug] : focus ? usedIn(focus.name) : [])

  return (
    <section id="skills" className="section-space" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="shell">
        <RevealLines id="skills-title" className="title" lines={['Tools I build with']} />
        <ProjectFilter
          message={describe(focus)}
          hasFocus={focus !== null}
          pinned={pinned?.type === 'project' ? pinned.slug : null}
          isLit={(slug) => litProjects.has(slug)}
          onPreview={(slug) => setPreview(slug ? { type: 'project', slug } : null)}
          onPin={(slug) => pin({ type: 'project', slug })}
        />
        <div className="mt-8 grid gap-x-10 gap-y-2 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category) => (
            <SkillGroup
              key={category.id}
              category={category}
              pinned={pinned?.type === 'skill' ? pinned.name : null}
              hasFocus={focus !== null}
              isLit={(skill) => litSkills.has(skill)}
              onPreview={(name) => setPreview(name ? { type: 'skill', name } : null)}
              onPin={(name) => pin({ type: 'skill', name })}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
