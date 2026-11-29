import { ButtonLink } from '@/components/ui/Button'
import type { Detail, Point, Project } from '@/types'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { Chapter } from './Chapter'
import { chapters } from './chapters'
import { Gallery } from './Gallery'
import { RepositoryLinks } from './RepositoryLinks'

function Details({ items }: { items: Array<Detail & { approach?: string }> }) {
  return (
    <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="border-t border-line pt-5">
          <h3 className="text-lg font-bold tracking-tight">{item.title}</h3>
          <p className="mt-2 text-muted">{item.detail}</p>
          {item.approach && (
            <p className="mt-3 text-silver">
              <strong className="font-semibold text-lime">Approach: </strong>
              {item.approach}
            </p>
          )}
        </li>
      ))}
    </ul>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="feature-list">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

/** A lead sentence followed by either bullets or titled points. */
function Narrative({ lead, points }: { lead: string; points: Point[] }) {
  const titled = points.filter((point): point is Detail => typeof point !== 'string')
  const plain = points.filter((point): point is string => typeof point === 'string')
  return (
    <>
      <p className="statement">{lead}</p>
      {plain.length > 0 && <div className="mt-8"><Bullets items={plain} /></div>}
      {titled.length > 0 && <div className="mt-10"><Details items={titled} /></div>}
    </>
  )
}

const subheading = 'text-xl font-bold tracking-tight'

/** The eleven-chapter story, in the order defined in `chapters`. */
export function CaseBody({ project }: { project: Project }) {
  const [opening, ...rest] = project.introduction
  const content = [
    <>
      <p className="statement">{opening}</p>
      {rest.map((paragraph) => <p key={paragraph} className="prose-serif mt-5 max-w-2xl">{paragraph}</p>)}
    </>,
    <Narrative lead={project.problem} points={project.problemPoints} />,
    <Narrative lead={project.solution} points={project.solutionPoints} />,
    <ArchitectureDiagram architecture={project.architecture} />,
    <>
      <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
        {project.features.map((group) => (
          <div key={group.title}>
            <h3 className={subheading}>{group.title}</h3>
            <div className="mt-2"><Bullets items={group.items} /></div>
          </div>
        ))}
      </div>
      {project.highlights && (
        <>
          <h3 className={`mt-12 ${subheading}`}>Engineering highlights</h3>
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
        <div key={group.group} className="grid gap-2 border-t border-line py-4 sm:grid-cols-[14rem_1fr]">
          <dt className="font-semibold text-muted">{group.group}</dt>
          <dd className="text-lg font-bold leading-snug tracking-tight text-bright">{group.items.join(', ')}</dd>
        </div>
      ))}
    </dl>,
    <Details items={project.challenges} />,
    <>
      <Details items={project.decisions} />
      {project.verification && (
        <div className="verified">
          <h3 className={subheading}>Checked against a real database</h3>
          <ul>{project.verification.map((line) => <li key={line}>{line}</li>)}</ul>
        </div>
      )}
    </>,
    <Gallery screenshots={project.screenshots} />,
    <>
      <p className="statement">{project.lessons.takeaway}</p>
      <h3 className={`mt-10 ${subheading}`}>What I gained experience in</h3>
      <div className="mt-2"><Bullets items={project.lessons.learned} /></div>
      <h3 className={`mt-12 ${subheading}`}>Known limits and next steps</h3>
      <div className="mt-2"><Bullets items={project.limitations} /></div>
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
