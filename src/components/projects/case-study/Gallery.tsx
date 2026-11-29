import type { Screenshot } from '@/types'
import { Placeholder } from './Placeholder'

export function Gallery({ screenshots }: { screenshots: Screenshot[] }) {
  if (!screenshots.length) {
    return (
      <Placeholder
        title="Screenshots are on the way"
        detail="Interface captures for this project have not been added yet. The repositories below show the working code."
      />
    )
  }

  return (
    <ul className={`gallery gallery--${screenshots[0]?.kind}`}>
      {screenshots.map((shot) => (
        <li key={shot.src}>
          <figure>
            <a href={shot.src} target="_blank" rel="noreferrer" data-cursor="Open full size" aria-label={`Open full size: ${shot.caption}`}>
              <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
            </a>
            <figcaption>{shot.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}
