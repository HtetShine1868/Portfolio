import { RevealLines } from '@/components/ui/RevealLines'
import { projects } from '@/data/projects'
import { Showcase } from './Showcase'

export function Work() {
  return (
    <section id="work" className="section-space work" aria-labelledby="work-title" tabIndex={-1}>
      <div className="shell">
        <header className="grid gap-6 lg:grid-cols-12">
          <RevealLines id="work-title" className="work-title display lg:col-span-12" lines={['Selected', 'work']} />
          {/* Tucked beside the shorter second line of the heading. */}
          <p className="prose-serif italic lg:col-span-4 lg:col-start-9 lg:-mt-16 lg:self-start">Turning ideas into working systems.</p>
        </header>
        <div className="mt-20 space-y-32 lg:mt-32 lg:space-y-52">
          {projects.map((project) => (
            <Showcase key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
