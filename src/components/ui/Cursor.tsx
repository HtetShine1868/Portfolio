import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useFinePointer, useReducedMotionPreference } from '@/hooks/useMediaQuery'

/**
 * A label that follows the pointer over elements marked with data-cursor.
 * The native cursor stays, so precision and affordances are unchanged.
 */
export function Cursor() {
  const fine = useFinePointer()
  const reduced = useReducedMotionPreference()
  const [label, setLabel] = useState('')
  const { pathname } = useLocation()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  const enabled = fine && !reduced

  useEffect(() => setLabel(''), [pathname])

  useEffect(() => {
    if (!enabled) return
    const move = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      const target = event.target instanceof Element ? event.target.closest('[data-cursor]') : null
      setLabel(target?.getAttribute('data-cursor') ?? '')
    }
    const hide = () => setLabel('')
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('scroll', hide, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', hide)
      document.documentElement.removeEventListener('pointerleave', hide)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div className="pointer-events-none fixed left-0 top-0 z-[90]" style={{ x: springX, y: springY }} aria-hidden="true">
      <AnimatePresence>
        {label && (
          <motion.span
            className="absolute left-4 top-4 whitespace-nowrap rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.18 }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
