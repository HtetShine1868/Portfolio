import { journeyStages } from '@/data/journey'
import { useMediaQuery, useReducedMotionPreference } from '@/hooks/useMediaQuery'
import { JourneyHeading } from './JourneyHeading'
import { JourneyTrack } from './JourneyTrack'
import { StageCard } from './StageCard'

export function Journey() {
  const roomy = useMediaQuery('(min-width: 1024px) and (min-height: 620px)')
  const reduced = useReducedMotionPreference()

  return (
    <section id="journey" className="journey" aria-labelledby="journey-title" tabIndex={-1}>
      {roomy && !reduced ? (
        <JourneyTrack />
      ) : (
        <div className="section-space">
          <JourneyHeading />
          <ol className="shell journey-list mt-12">
            {journeyStages.map((stage) => (
              <li key={stage.title}>
                <StageCard stage={stage} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  )
}
