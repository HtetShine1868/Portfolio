import { useNavigate } from 'react-router-dom'
import type { Project } from '@/types'
import { ProjectText } from './ProjectText'
import { ProjectVisual } from './visuals/ProjectVisual'

/** Picture and text side by side, swapping sides on every other project. */
export function Showcase({ project }: { project: Project }) {
  const navigate = useNavigate()

  return (
    <article className={`showcase showcase--${project.variant}`} aria-labelledby={`work-${project.slug}`}>
      <div className="showcase__visual">
        {/* Pointer shortcut. Keyboard and screen reader users have the button beside it. */}
        <div className="showcase__frame" data-cursor="View case study" onClick={() => navigate(`/work/${project.slug}`)}>
          <ProjectVisual project={project} />
        </div>
      </div>
      <div className="showcase__text">
        <ProjectText project={project} />
      </div>
    </article>
  )
}
