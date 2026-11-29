import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { useReducedMotionPreference } from '@/hooks/useMediaQuery'

function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.42, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

/** A paragraph that lights up word by word as it is read. */
export function ScrollStatement({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduced = useReducedMotionPreference()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] })
  const words = text.split(' ')

  return (
    <p ref={ref} className={className}>
      {reduced
        ? text
        : words.map((word, index) => (
            <Word key={`${word}-${index}`} progress={scrollYProgress} range={[index / words.length, (index + 1) / words.length]}>
              {word}
            </Word>
          ))}
    </p>
  )
}
