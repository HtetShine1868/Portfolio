import type { CSSProperties } from 'react'
import { RevealLines } from '@/components/ui/RevealLines'
import { projects } from '@/data/projects'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { Showcase, slotId } from './Showcase'

export function Work() {
  const { scrollTo } = useSmoothScroll()

  return (
    <section id="work" className="section-space work" aria-labelledby="work-title" tabIndex={-1}>
      <div className="shell">
        <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <RevealLines id="work-title" className="title" lines={['Selected work']} />
          <p className="prose-serif italic">Turning ideas into working systems.</p>
        </header>
        <ul className="jump" aria-label="Jump to a project">
          {projects.map((project) => (
            <li key={project.slug} style={{ '--accent': project.accent } as CSSProperties}>
              <button type="button" onClick={() => scrollTo(slotId(project.slug))}>{project.name}</button>
            </li>
          ))}
        </ul>
        {/* The cards share one parent, so each can stick while the next slides over it. */}
        <div className="mt-10">
          {projects.map((project, index) => (
            <Showcase key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
