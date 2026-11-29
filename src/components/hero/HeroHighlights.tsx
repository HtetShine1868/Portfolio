import type { CSSProperties } from 'react'
import { heroHighlights } from '@/data/achievements'

/** The results a visitor should not have to scroll for. */
export function HeroHighlights() {
  return (
    <ul className="hero__highlights shell hero__step" style={{ '--step': 5 } as CSSProperties} aria-label="Highlights">
      {heroHighlights.map((item) => (
        <li key={item.title}>
          <strong>{item.title}</strong>
          <span>{item.detail}</span>
        </li>
      ))}
    </ul>
  )
}
