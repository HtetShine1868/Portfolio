import type { Screenshot } from '@/types'

/** One large screen with a second one overlapping its corner. */
export function ScreensVisual({ screenshots }: { screenshots: Screenshot[] }) {
  return (
    <div className="visual visual--screens">
      {screenshots.slice(0, 2).map((shot, index) => (
        <img
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading="lazy"
          decoding="async"
          className={`screen screen--${index}`}
        />
      ))}
    </div>
  )
}
