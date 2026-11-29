import { RevealLines } from '@/components/ui/RevealLines'
import { about } from '@/data/about'
import { KeywordBands } from './KeywordBands'
import { ScrollStatement } from './ScrollStatement'

export function About() {
  const [first = '', second = ''] = about.headline

  return (
    <section id="about" className="section-space" aria-labelledby="about-title" tabIndex={-1}>
      <div className="shell">
        <RevealLines id="about-title" className="about-headline" lines={[first, second]} />

        <div className="mt-14 grid gap-y-10 lg:mt-24 lg:grid-cols-12 lg:gap-x-8">
          <ScrollStatement
            text={about.lead}
            className="text-[clamp(1.6rem,3.2vw,3rem)] font-medium leading-[1.2] tracking-tight text-bright lg:col-span-9 lg:col-start-4"
          />
          <div className="space-y-6 lg:col-span-5 lg:col-start-6 lg:mt-8">
            {about.story.map((paragraph) => (
              <p key={paragraph} className="prose-serif">{paragraph}</p>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-24 lg:mt-36">
        <KeywordBands keywords={about.keywords} />
      </div>

      <div className="shell mt-24 lg:mt-36">
        <h3 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">How I approach a problem</h3>
        <ul className="mt-12 grid gap-y-12 md:grid-cols-3 md:gap-x-10">
          {about.principles.map((principle, index) => (
            <li key={principle.title} className={`principle ${index === 1 ? 'md:mt-16' : index === 2 ? 'md:mt-32' : ''}`}>
              <h4 className="text-2xl font-bold tracking-tight">{principle.title}</h4>
              <p className="mt-4 max-w-sm text-muted">{principle.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
