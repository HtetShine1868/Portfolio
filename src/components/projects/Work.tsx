import { RevealLines } from '@/components/ui/RevealLines'
import { projects } from '@/data/projects'
import { Showcase } from './Showcase'

export function Work() {
  return (
    <section id="work" className="section-space work" aria-labelledby="work-title" tabIndex={-1}>
      <div className="shell">
        <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <RevealLines id="work-title" className="title" lines={['Selected work']} />
          <p className="prose-serif italic">Turning ideas into working systems.</p>
        </header>
        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {projects.map((project) => (
            <Showcase key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
