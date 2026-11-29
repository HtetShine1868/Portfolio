import { ButtonLink } from '@/components/ui/Button'
import type { Project } from '@/types'
import { TagList } from './TagList'

export function ProjectText({ project }: { project: Project }) {
  return (
    <div>
      <p className="flex items-baseline gap-3 text-sm font-medium text-muted">
        <span className="text-lg font-extrabold text-lime [font-stretch:125%]">{project.number}</span>
        {project.category}
      </p>
      <h3 id={`work-${project.slug}`} className="project-name mt-2">{project.name}</h3>
      {project.achievement && (
        <p className="mt-3 inline-block rounded-full bg-lime px-3 py-1 text-sm font-bold text-ink">{project.achievement}</p>
      )}
      <p className="mt-4 max-w-md text-silver">{project.summary}</p>
      <p className="proof">{project.proof}</p>
      <TagList items={project.stack} className="mt-5" />
      <ButtonLink to={`/work/${project.slug}`} variant="outline" className="mt-7" aria-describedby={`work-${project.slug}`}>
        View case study
      </ButtonLink>
    </div>
  )
}
