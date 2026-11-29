import { ButtonLink } from '@/components/ui/Button'
import type { Project } from '@/types'
import { TagList } from './TagList'

export function ProjectText({ project }: { project: Project }) {
  return (
    <div>
      <p className="flex items-baseline gap-4 text-sm font-medium text-muted">
        <span className="text-2xl font-extrabold text-lime [font-stretch:125%]">{project.number}</span>
        {project.category}
      </p>
      <h3 id={`work-${project.slug}`} className="project-name mt-3">{project.name}</h3>
      {project.achievement && (
        <p className="mt-4 inline-block rounded-full bg-lime px-4 py-1.5 text-sm font-bold text-ink">{project.achievement}</p>
      )}
      <p className="mt-5 max-w-md text-lg text-bright">{project.summary}</p>
      <dl className="mt-6 max-w-md space-y-4 border-l border-line pl-5 text-[0.95rem]">
        <div>
          <dt className="font-semibold text-silver">The problem</dt>
          <dd className="text-muted">{firstSentence(project.problem)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-silver">The answer</dt>
          <dd className="text-muted">{firstSentence(project.solution)}</dd>
        </div>
      </dl>
      <TagList items={project.stack} className="mt-7" />
      <ButtonLink to={`/work/${project.slug}`} variant="outline" className="mt-8" aria-describedby={`work-${project.slug}`}>
        View case study
      </ButtonLink>
    </div>
  )
}

function firstSentence(text: string): string {
  return /^.*?[.!?](?=\s|$)/.exec(text)?.[0] ?? text
}
