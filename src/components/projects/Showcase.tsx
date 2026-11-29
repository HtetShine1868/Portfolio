import type { CSSProperties, FocusEvent, PointerEvent } from 'react'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import type { Project, ProjectSlug } from '@/types'
import { ProjectText } from './ProjectText'
import { ProjectVisual } from './visuals/ProjectVisual'

/** An invisible marker where each card sits before it starts sticking. */
export const slotId = (slug: ProjectSlug) => `slot-${slug}`

export function Showcase({ project, index }: { project: Project; index: number }) {
  const { scrollTo } = useSmoothScroll()

  const glow = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`)
    event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`)
  }

  // Tabbing back into a card that another one covers brings it into view.
  const uncover = (event: FocusEvent<HTMLElement>) => {
    if (!event.target.matches(':focus-visible')) return
    const box = event.target.getBoundingClientRect()
    const top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)
    if (top && !event.currentTarget.contains(top)) scrollTo(slotId(project.slug), { immediate: true })
  }

  return (
    <>
      {/* The negative margin leaves room for the fixed navigation when jumping here. */}
      <span id={slotId(project.slug)} className="slot relative -top-24" aria-hidden="true" />
      <article
        className={`showcase showcase--${project.variant}`}
        style={{ '--accent': project.accent, '--i': index } as CSSProperties}
        aria-labelledby={`work-${project.slug}`}
        onPointerMove={glow}
        onFocus={uncover}
      >
        <div className="showcase__text">
          <ProjectText project={project} />
        </div>
        <div className="showcase__visual">
          <ProjectVisual project={project} />
        </div>
      </article>
    </>
  )
}
