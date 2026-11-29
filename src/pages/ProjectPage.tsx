import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CaseBody } from '@/components/projects/case-study/CaseBody'
import { CaseHero } from '@/components/projects/case-study/CaseHero'
import { ChapterIndex } from '@/components/projects/case-study/ChapterIndex'
import { findProject, nextProject } from '@/data/projects'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import '@/styles/case-study.css'
import { NotFoundPage } from './NotFoundPage'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = findProject(slug)
  const { scrollTo } = useSmoothScroll()
  useDocumentTitle(project?.name)

  useEffect(() => scrollTo(undefined, { immediate: true }), [slug, scrollTo])

  if (!project) return <NotFoundPage />
  const next = nextProject(project.slug)

  return (
    <article key={project.slug}>
      <CaseHero project={project} />
      <div className="shell case-layout">
        <ChapterIndex />
        <CaseBody project={project} />
      </div>
      <Link to={`/work/${next.slug}`} className="next-project">
        <span className="shell flex items-center justify-between gap-6">
          <span>
            <span className="block text-sm font-semibold">Next project</span>
            <span className="next-project__name">{next.name}</span>
          </span>
          <ArrowRight className="next-project__arrow" aria-hidden="true" />
        </span>
      </Link>
    </article>
  )
}
