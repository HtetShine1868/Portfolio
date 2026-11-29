import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDesktop, useReducedMotionPreference } from '@/hooks/useMediaQuery'
import type { Project } from '@/types'
import { ProjectText } from './ProjectText'
import { ProjectVisual } from './visuals/ProjectVisual'

/** Each variant arranges the same two pieces differently. */
export function Showcase({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null)
  const navigate = useNavigate()
  const desktop = useDesktop()
  const reduced = useReducedMotionPreference()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], [48, -48])
  const parallax = desktop && !reduced

  return (
    <article ref={ref} className={`showcase showcase--${project.variant}`} aria-labelledby={`work-${project.slug}`}>
      <motion.div className="showcase__visual" style={{ y: parallax ? drift : 0 }}>
        {/* Pointer shortcut. Keyboard and screen reader users have the button beside it. */}
        <div className="showcase__frame" data-cursor="View case study" onClick={() => navigate(`/work/${project.slug}`)}>
          <ProjectVisual project={project} />
        </div>
      </motion.div>
      <div className="showcase__text">
        <ProjectText project={project} />
      </div>
    </article>
  )
}
