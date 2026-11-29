import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import type { Screenshot } from '@/types'

/** A ring of real app screens: tap a phone or use the arrows to bring it forward. */
export function PhonesVisual({ screenshots }: { screenshots: Screenshot[] }) {
  const count = screenshots.length
  const [active, setActive] = useState(Math.floor(count / 2))
  const turn = (step: number) => setActive((current) => (current + step + count) % count)

  return (
    <div className="visual">
      <div className="carousel__stage">
        {screenshots.map((shot, index) => {
          // Position relative to the front phone, from -half to +half.
          const half = Math.floor(count / 2)
          const offset = ((index - active + count + half) % count) - half
          const depth = Math.abs(offset)
          return (
            <button
              key={shot.src}
              type="button"
              className="carousel__phone"
              data-depth={Math.min(depth, 2)}
              style={{ '--o': offset, zIndex: count - depth } as CSSProperties}
              tabIndex={-1}
              aria-hidden={depth > 0}
              onClick={() => setActive(index)}
            >
              <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
            </button>
          )
        })}
      </div>
      <div className="carousel__bar">
        <button type="button" className="round-button" aria-label="Previous screen" onClick={() => turn(-1)}>
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <p aria-live="polite">{screenshots[active]?.caption}</p>
        <button type="button" className="round-button" aria-label="Next screen" onClick={() => turn(1)}>
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
