import type { PointerEvent } from 'react'
import { useReducedMotionPreference } from '@/hooks/useMediaQuery'

/** Leans an element a few degrees toward the mouse, through --rx and --ry. */
export function useTilt(degrees = 5) {
  const reduced = useReducedMotionPreference()

  return {
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (reduced || event.pointerType !== 'mouse') return
      const box = event.currentTarget.getBoundingClientRect()
      const x = (event.clientX - box.left) / box.width - 0.5
      const y = (event.clientY - box.top) / box.height - 0.5
      event.currentTarget.style.setProperty('--rx', `${(-y * degrees).toFixed(2)}deg`)
      event.currentTarget.style.setProperty('--ry', `${(x * degrees).toFixed(2)}deg`)
    },
    onPointerLeave: (event: PointerEvent<HTMLElement>) => {
      event.currentTarget.style.removeProperty('--rx')
      event.currentTarget.style.removeProperty('--ry')
    },
  }
}
