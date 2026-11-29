import { motion, useScroll, useTransform } from 'framer-motion'
import { useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent } from 'react'
import { journeyStages } from '@/data/journey'
import { JourneyHeading } from './JourneyHeading'
import { StageCard } from './StageCard'

/** Desktop: vertical scrolling walks sideways up a staircase of stages. */
export function JourneyTrack() {
  const section = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLOListElement>(null)
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, (value) => -value * distance)
  const fill = useTransform(scrollYProgress, [0, 1], [0.12, 1])

  useLayoutEffect(() => {
    const element = track.current
    if (!element) return
    const measure = () => setDistance(Math.max(element.scrollWidth - window.innerWidth, 0))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  // Keyboard users tabbing to an off-screen stage are scrolled to it.
  const reveal = (event: FocusEvent<HTMLLIElement>) => {
    const element = section.current
    if (!element || !distance || !event.target.matches(':focus-visible')) return
    const offset = event.currentTarget.offsetLeft - window.innerWidth * 0.2
    const progress = Math.min(Math.max(offset / distance, 0), 1)
    const top = element.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + progress * (element.offsetHeight - window.innerHeight) })
  }

  return (
    <div ref={section} style={{ height: `calc(100svh + ${distance}px)` }}>
      <div className="journey-stage">
        <JourneyHeading />
        <motion.ol ref={track} className="journey-track" style={{ x }}>
          {journeyStages.map((stage, index) => (
            <li
              key={stage.title}
              className="stage"
              style={{ '--rise': index / (journeyStages.length - 1) } as CSSProperties}
              onFocus={reveal}
            >
              <StageCard stage={stage} />
            </li>
          ))}
        </motion.ol>
        <div className="shell">
          <div className="h-0.5 bg-line" aria-hidden="true">
            <motion.div className="h-full origin-left bg-lime" style={{ scaleX: fill }} />
          </div>
        </div>
      </div>
    </div>
  )
}
