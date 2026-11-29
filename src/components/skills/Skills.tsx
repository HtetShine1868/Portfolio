import { useRef, useState } from 'react'
import { RevealLines } from '@/components/ui/RevealLines'
import { projectName, projects } from '@/data/projects'
import { projectSkills, skillCategories } from '@/data/skills'
import { useDesktop } from '@/hooks/useMediaQuery'
import type { ProjectSlug } from '@/types'
import { ProjectIndex } from './ProjectIndex'
import { SkillGroup } from './SkillGroup'
import { useConnections } from './useConnections'

type Focus = { type: 'skill'; name: string } | { type: 'project'; slug: ProjectSlug } | null

const usedIn = (skill: string) => projects.filter((project) => projectSkills[project.slug].includes(skill)).map((p) => p.slug)

function describe(focus: Focus): string {
  if (!focus) return 'Pick a technology to see which projects use it, or a project to see its stack.'
  if (focus.type === 'project') return `${projectName(focus.slug)} brings these together.`
  const slugs = usedIn(focus.name)
  if (!slugs.length) return `${focus.name} is part of the toolkit. No case study here lists it.`
  return `${focus.name} appears in ${new Intl.ListFormat('en').format(slugs.map(projectName))}.`
}

export function Skills() {
  const root = useRef<HTMLDivElement>(null)
  const desktop = useDesktop()
  const [preview, setPreview] = useState<Focus>(null)
  const [pinned, setPinned] = useState<string | null>(null)
  const focus: Focus = preview ?? (pinned ? { type: 'skill', name: pinned } : null)

  const pairs: Array<[string, string]> =
    focus?.type === 'skill'
      ? usedIn(focus.name).map((slug) => [focus.name, slug])
      : focus?.type === 'project'
        ? projectSkills[focus.slug].map((name) => [name, focus.slug])
        : []
  const paths = useConnections(root, pairs, desktop)

  const litSkills = new Set(focus?.type === 'skill' ? [focus.name] : pairs.map(([skill]) => skill))
  const litProjects = new Set<string>(focus?.type === 'project' ? [focus.slug] : pairs.map(([, slug]) => slug))

  return (
    <section id="skills" className="section-space" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="shell">
        <RevealLines id="skills-title" className="title" lines={['A stack that', 'connects.']} />
        <div ref={root} className="relative mt-14 lg:mt-20 lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-40">
          <svg className="connections" aria-hidden="true">
            {paths.map((d) => <path key={d} d={d} pathLength={1} />)}
          </svg>
          <div>
            {skillCategories.map((category) => (
              <SkillGroup
                key={category.id}
                category={category}
                pinned={pinned}
                hasFocus={focus !== null}
                isLit={(skill) => litSkills.has(skill)}
                onPreview={(name) => setPreview(name ? { type: 'skill', name } : null)}
                onPin={(name) => setPinned((current) => (current === name ? null : name))}
              />
            ))}
          </div>
          <ProjectIndex
            message={describe(focus)}
            hasFocus={focus !== null}
            isLit={(slug) => litProjects.has(slug)}
            onPreview={(slug) => setPreview(slug ? { type: 'project', slug } : null)}
          />
        </div>
      </div>
    </section>
  )
}
