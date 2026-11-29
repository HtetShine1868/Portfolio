import { useState } from 'react'
import { useTilt } from '@/components/ui/tilt'
import type { Screenshot } from '@/types'

/** One large, fully visible screen. The thumbnails switch it. */
export function ScreensVisual({ screenshots }: { screenshots: Screenshot[] }) {
  const [active, setActive] = useState(0)
  const tilt = useTilt()
  const shot = screenshots[active] ?? screenshots[0]
  if (!shot) return null

  return (
    <div className="visual viewer">
      <div className="viewer__screen" {...tilt}>
        <img key={shot.src} src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
      </div>
      <p className="viewer__caption" aria-live="polite">{shot.caption}</p>
      <ul className="viewer__thumbs" aria-label="Choose a screen">
        {screenshots.map((item, index) => (
          <li key={item.src}>
            <button type="button" aria-pressed={index === active} aria-label={item.caption} onClick={() => setActive(index)}>
              <img src={item.src} alt="" width={item.width} height={item.height} loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
