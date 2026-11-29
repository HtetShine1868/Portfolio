import type { PointerEvent } from 'react'
import { profile } from '@/data/profile'

/** The surname as polished metal: a light follows the pointer across it. */
export function ShineWordmark() {
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - box.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - box.top}px`)
    event.currentTarget.dataset.lit = 'true'
  }

  return (
    <div
      className="wordmark"
      onPointerMove={move}
      onPointerLeave={(event) => delete event.currentTarget.dataset.lit}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1000 190" className="block w-full">
        <text x="500" y="172" textAnchor="middle" textLength="996" lengthAdjust="spacingAndGlyphs">
          {profile.lastName.toUpperCase()}
        </text>
      </svg>
      <div className="wordmark__light">
        <svg viewBox="0 0 1000 190" className="block w-full">
          <text x="500" y="172" textAnchor="middle" textLength="996" lengthAdjust="spacingAndGlyphs">
            {profile.lastName.toUpperCase()}
          </text>
        </svg>
      </div>
    </div>
  )
}
