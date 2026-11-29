import { motion } from 'framer-motion'

interface RevealLinesProps {
  lines: string[]
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  id?: string
}

/** Headline lines slide up from behind a mask the first time they enter view. */
export function RevealLines({ lines, as: Tag = 'h2', className = '', id }: RevealLinesProps) {
  return (
    <Tag className={className} id={id}>
      {lines.map((line, index) => (
        <motion.span
          key={line}
          // Clip vertically only, so a wide word is never cut at the side.
          className="block overflow-y-clip pb-[0.08em] -mb-[0.08em]"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.6 }}
        >
          <motion.span
            className="block"
            variants={{ hidden: { y: '105%' }, shown: { y: 0 } }}
            transition={{ duration: 0.9, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
          >
            {line}{' '}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  )
}
