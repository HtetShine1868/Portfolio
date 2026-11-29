import Lenis from 'lenis'
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react'
import { useReducedMotionPreference } from './useMediaQuery'

interface ScrollApi {
  /** Scrolls to a section id, or to the top when the id is omitted. */
  scrollTo: (id?: string, options?: { immediate?: boolean; focus?: boolean }) => void
  /** Pauses scrolling while an overlay is open. */
  setLocked: (locked: boolean) => void
}

const ScrollContext = createContext<ScrollApi | null>(null)

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotionPreference()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.11 })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduced])

  const scrollTo = useCallback<ScrollApi['scrollTo']>(
    (id, options = {}) => {
      const target = id ? document.getElementById(id) : null
      const top = target ? target.getBoundingClientRect().top + window.scrollY : 0
      const immediate = options.immediate || reduced
      const lenis = lenisRef.current
      if (lenis) {
        lenis.resize()
        lenis.scrollTo(top, { immediate, force: true })
      } else {
        window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' })
      }
      // Move keyboard focus with the view so the next Tab continues from here.
      if (target && options.focus) target.focus({ preventScroll: true })
    },
    [reduced],
  )

  const setLocked = useCallback((locked: boolean) => {
    document.documentElement.style.overflow = locked ? 'hidden' : ''
    if (locked) lenisRef.current?.stop()
    else lenisRef.current?.start()
  }, [])

  return <ScrollContext.Provider value={{ scrollTo, setLocked }}>{children}</ScrollContext.Provider>
}

export function useSmoothScroll(): ScrollApi {
  const context = useContext(ScrollContext)
  if (!context) throw new Error('useSmoothScroll must be used inside SmoothScrollProvider')
  return context
}
