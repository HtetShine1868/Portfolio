import { useEffect, useState, type MouseEvent } from 'react'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { chapters } from './chapters'

export function ChapterIndex() {
  const { scrollTo } = useSmoothScroll()
  const [active, setActive] = useState('introduction')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting)
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-30% 0px -65% 0px' },
    )
    chapters.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  const jump = (id: string) => (event: MouseEvent) => {
    event.preventDefault()
    scrollTo(id, { focus: true })
  }

  return (
    <nav aria-label="Case study chapters" className="chapter-index">
      <ol>
        {chapters.map((chapter) => (
          <li key={chapter.id}>
            <a href={`#${chapter.id}`} onClick={jump(chapter.id)} aria-current={active === chapter.id ? 'location' : undefined}>
              <span aria-hidden="true">{chapter.number}</span>
              {chapter.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
