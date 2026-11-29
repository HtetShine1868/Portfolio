import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '@/data/projects'
import type { ProjectSlug } from '@/types'

interface ProjectIndexProps {
  message: string
  isLit: (slug: ProjectSlug) => boolean
  hasFocus: boolean
  onPreview: (slug: ProjectSlug | null) => void
}

export function ProjectIndex({ message, isLit, hasFocus, onPreview }: ProjectIndexProps) {
  return (
    <aside className="project-index" aria-label="Where each technology is used">
      <p className="min-h-12 text-sm text-silver" role="status">{message}</p>
      <ul className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-3">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              to={`/work/${project.slug}`}
              data-project={project.slug}
              className={`node ${isLit(project.slug) ? 'node--lit' : hasFocus ? 'node--dim' : ''}`}
              onPointerEnter={(event) => event.pointerType === 'mouse' && onPreview(project.slug)}
              onPointerLeave={() => onPreview(null)}
              onFocus={() => onPreview(project.slug)}
              onBlur={() => onPreview(null)}
            >
              <span>{project.name}</span>
              <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}
