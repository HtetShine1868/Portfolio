import { ArrowLeft } from 'lucide-react'
import { SectionLink } from '@/components/layout/SectionLink'
import type { Project } from '@/types'
import { ProjectVisual } from '../visuals/ProjectVisual'

export function CaseHero({ project }: { project: Project }) {
  const facts = [
    project.achievement && ['Achievement', project.achievement],
    project.team && ['Role and team', project.team],
    ['Stack', project.stack.join(', ')],
  ].filter(Boolean) as Array<[string, string]>

  return (
    <header className="case-hero">
      <div className="shell">
        <SectionLink to="work" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-lime">
          <ArrowLeft className="size-4" aria-hidden="true" /> All work
        </SectionLink>
        <p className="mt-10 flex items-baseline gap-4 text-sm font-medium text-muted">
          <span className="text-2xl font-extrabold text-lime [font-stretch:125%]">{project.number}</span>
          {project.category}
        </p>
        <h1 className="case-title display">{project.name}</h1>
        {project.tagline && <p className="prose-serif mt-3 italic">{project.tagline}</p>}
        <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt className="text-sm text-muted">{term}</dt>
              <dd className={`mt-1 font-semibold ${term === 'Achievement' ? 'text-lime' : 'text-bright'}`}>{value}</dd>
            </div>
          ))}
        </dl>
        {/* Decorative here: the same imagery is described in the screens chapter. */}
        <div className={`case-visual case-visual--${project.variant}`} aria-hidden="true">
          <ProjectVisual project={project} />
        </div>
      </div>
    </header>
  )
}
