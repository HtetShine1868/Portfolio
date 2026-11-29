import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useReducedMotionPreference } from '@/hooks/useMediaQuery'

/** The keywords as two oversized lines that slide against each other on scroll. */
export function KeywordBands({ keywords }: { keywords: string[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotionPreference()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const forward = useTransform(scrollYProgress, [0, 1], ['2%', '-34%'])
  const backward = useTransform(scrollYProgress, [0, 1], ['-38%', '-2%'])
  const rows = [keywords.slice(0, 3), keywords.slice(2)]

  if (reduced) {
    return (
      <ul className="shell flex flex-wrap gap-x-8 gap-y-2" aria-label="Interests">
        {keywords.map((word) => (
          <li key={word} className="display text-3xl sm:text-5xl">{word}</li>
        ))}
      </ul>
    )
  }

  return (
    <div ref={ref} className="overflow-hidden border-y border-line py-6 sm:py-10">
      <ul className="sr-only" aria-label="Interests">
        {keywords.map((word) => <li key={word}>{word}</li>)}
      </ul>
      {rows.map((row, index) => (
        <motion.div key={index} className="flex w-max items-center whitespace-nowrap" style={{ x: index ? backward : forward }} aria-hidden="true">
          {[...row, ...row].map((word, i) => (
            <span key={`${word}-${i}`} className="flex items-center">
              <span className={`keyword ${(i + index) % 2 ? 'keyword--outline' : ''}`}>{word}</span>
              <span className="mx-6 h-2 w-10 -rotate-12 rounded-full bg-lime sm:mx-10 sm:w-16" />
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  )
}
