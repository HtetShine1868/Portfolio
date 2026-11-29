import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useSmoothScroll } from './useSmoothScroll'

/**
 * Positions the home page when it is entered with a section hash, for example
 * from a case study, a shared link or the browser's back button.
 */
export function useHashScroll() {
  const { hash, state } = useLocation()
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    // In-page navigation scrolls itself.
    if (!hash || (state as { handled?: boolean } | null)?.handled) return
    // Wait for layout that depends on measurement, such as the journey track.
    const timer = window.setTimeout(() => scrollTo(hash.slice(1), { immediate: true, focus: true }), 120)
    return () => window.clearTimeout(timer)
  }, [hash, state, scrollTo])
}
