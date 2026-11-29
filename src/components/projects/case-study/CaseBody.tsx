import { ButtonLink } from '@/components/ui/Button'
import type { Detail, Project } from '@/types'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { Chapter } from './Chapter'
import { chapters } from './chapters'
import { Gallery } from './Gallery'
import { Placeholder } from './Placeholder'
import { RepositoryLinks } from './RepositoryLinks'

function Details({ items, columns }: { items: Detail[]; columns?: boolean }) {
  return (
    <ul className={columns ? 'grid gap-x-10 gap-y-8 md:grid-cols-2' : 'space-y-8'}>
      {items.map((item) => (
        <li key={item.title} className="border-t border-line pt-5">
          <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
          <p className="mt-2 max-w-2xl text-muted">{item.detail}</p>
        </li>
      ))}
    </ul>
  )
}

/** The eleven-chapter story, in the order defined in `chapters`. */
export function CaseBody({ project }: { project: Project }) {
  const content = [
    <p className="statement">{project.summary}</p>,
    <p className="statement">{project.problem}</p>,
    <p className="statement">{project.solution}</p>,
    <ArchitectureDiagram architecture={project.architecture} />,
    <>
      <ul className="feature-list">
        {project.features.map((feature) => <li key={feature}>{feature}</li>)}
      </ul>
      {project.highlights && (
        <>
          <h3 className="mt-12 text-2xl font-bold tracking-tight">Engineering highlights</h3>
          <ul className="mt-5 flex flex-wrap gap-3">
            {project.highlights.map((item) => (
              <li key={item} className="rounded-full bg-lime px-4 py-2 text-sm font-bold text-ink">{item}</li>
            ))}
          </ul>
        </>
      )}
    </>,
    <dl>
      {project.technologies.map((group) => (
        <div key={group.group} className="grid gap-2 border-t border-line py-5 sm:grid-cols-[14rem_1fr]">
          <dt className="font-semibold text-muted">{group.group}</dt>
          <dd className="text-2xl font-bold leading-snug tracking-tight text-bright">{group.items.join(', ')}</dd>
        </div>
      ))}
    </dl>,
    <Details items={project.challenges} columns />,
    <>
      <Details items={project.decisions} />
      {project.verification && (
        <div className="verified">
          <h3 className="text-xl font-bold">Checked against a real database</h3>
          <ul>{project.verification.map((line) => <li key={line}>{line}</li>)}</ul>
        </div>
      )}
    </>,
    <Gallery screenshots={project.screenshots} />,
    <>
      {project.lessons.length ? (
        <ul className="space-y-4">{project.lessons.map((lesson) => <li key={lesson} className="statement">{lesson}</li>)}</ul>
      ) : (
        <Placeholder title="Reflection to come" detail="I have not written up the lessons from this project yet." />
      )}
      <h3 className="mt-12 text-2xl font-bold tracking-tight">Known limits and next steps</h3>
      <ul className="feature-list mt-5">{project.limitations.map((limit) => <li key={limit}>{limit}</li>)}</ul>
    </>,
    <>
      <RepositoryLinks project={project} />
      <ButtonLink to="/#contact" className="mt-10">Ask me about this project</ButtonLink>
    </>,
  ]

  return (
    <div className="min-w-0">
      {chapters.map((chapter, index) => (
        <Chapter key={chapter.id} chapter={chapter}>{content[index]}</Chapter>
      ))}
    </div>
  )
}
