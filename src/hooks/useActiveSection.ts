import { useEffect, useState } from 'react'
import type { SectionId } from '@/types'

/** The section currently crossing the upper-middle of the viewport. */
export function useActiveSection(ids: SectionId[], enabled: boolean): SectionId {
  const [active, setActive] = useState<SectionId>('home')

  useEffect(() => {
    if (!enabled) return
    let frame = 0
    const measure = () => {
      frame = 0
      const line = window.innerHeight * 0.4
      let current: SectionId = 'home'
      for (const id of ids) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= line) current = id
      }
      // The last section can be too short to reach the line.
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      setActive(atEnd ? (ids[ids.length - 1] ?? current) : current)
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids, enabled])

  return active
}
