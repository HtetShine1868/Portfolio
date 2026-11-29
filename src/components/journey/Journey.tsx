import { RevealLines } from '@/components/ui/RevealLines'
import { journeyStages } from '@/data/journey'
import { StageCard } from './StageCard'

/** The order of learning, read left to right. Each lime marker runs a little further. */
export function Journey() {
  return (
    <section id="journey" className="journey section-space" aria-labelledby="journey-title" tabIndex={-1}>
      <div className="shell">
        <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <RevealLines id="journey-title" className="title" lines={['One layer at a time']} />
          <p className="max-w-sm text-muted">The order I learned things in, and where each one shows up in my work.</p>
        </header>
        <ol className="journey-grid">
          {journeyStages.map((stage, index) => (
            <li key={stage.title} className="stage">
              <span className="stage__number" aria-hidden="true">{index + 1}</span>
              <StageCard stage={stage} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
