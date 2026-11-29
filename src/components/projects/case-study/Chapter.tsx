import type { ReactNode } from 'react'
import type { ChapterMeta } from './chapters'

export function Chapter({ chapter, children }: { chapter: ChapterMeta; children: ReactNode }) {
  return (
    <section id={chapter.id} className="chapter" aria-labelledby={`${chapter.id}-title`} tabIndex={-1}>
      <h2 id={`${chapter.id}-title`} className="chapter__title">
        <span className="chapter__number" aria-hidden="true">{chapter.number}</span>
        {chapter.title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}
