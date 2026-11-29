import { ButtonLink } from '@/components/ui/Button'
import { TechIcon } from '@/components/ui/TechIcon'
import type { Project } from '@/types'
import { TagList } from './TagList'

export function ProjectText({ project }: { project: Project }) {
  const code = project.repositories[0]

  return (
    <div>
      <p className="flex items-center gap-4 text-sm font-semibold text-silver">
        <span className="project-number">{project.number}</span>
        {project.category}
      </p>
      <h3 id={`work-${project.slug}`} className="project-name mt-3">{project.name}</h3>
      {project.achievement && <p className="project-badge">{project.achievement}</p>}
      <p className="showcase__summary mt-4 max-w-md text-silver">{project.summary}</p>
      <p className="proof">{project.proof}</p>
      <TagList items={project.stack} className="tags mt-5" />
      <div className="showcase__actions mt-7 flex flex-wrap items-center gap-3">
        <ButtonLink to={`/work/${project.slug}`} className="showcase__cta" aria-describedby={`work-${project.slug}`}>
          View case study
        </ButtonLink>
        {code && (
          <a href={code.url} target="_blank" rel="noreferrer" className="code-link" aria-describedby={`work-${project.slug}`}>
            <TechIcon name="github" className="size-5" />
            Code
          </a>
        )}
      </div>
    </div>
  )
}
