import { Link } from 'react-router-dom'
import { projectName } from '@/data/projects'
import type { JourneyStage } from '@/types'

export function StageCard({ stage }: { stage: JourneyStage }) {
  return (
    <>
      <h3 className="stage__title">{stage.title}</h3>
      <p className="mt-2 max-w-xs text-sm text-muted">{stage.description}</p>
      {stage.projects.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm" aria-label={`Projects using ${stage.title}`}>
          {stage.projects.map((slug) => (
            <li key={slug}>
              <Link to={`/work/${slug}`} className="text-silver underline decoration-line underline-offset-4 hover:text-lime hover:decoration-lime">
                {projectName(slug)}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
