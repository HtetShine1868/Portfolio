import { RevealLines } from '@/components/ui/RevealLines'
import { about } from '@/data/about'

export function About() {
  return (
    <section id="about" className="section-space" aria-labelledby="about-title" tabIndex={-1}>
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12">
          <RevealLines id="about-title" className="about-headline lg:col-span-5" lines={about.headline} />
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-xl font-medium leading-snug text-bright lg:text-2xl">{about.lead}</p>
            <p className="prose-serif mt-5">{about.story}</p>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2" aria-label="Interests">
              {about.keywords.map((word) => (
                <li key={word} className="keyword">{word}</li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="mt-20 text-2xl font-bold tracking-tight lg:mt-28">How I approach a problem</h3>
        <ul className="mt-8 grid gap-y-10 md:grid-cols-3 md:gap-x-10">
          {about.principles.map((principle) => (
            <li key={principle.title} className="principle">
              <h4 className="text-lg font-bold tracking-tight">{principle.title}</h4>
              <p className="mt-2 max-w-sm text-muted">{principle.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
