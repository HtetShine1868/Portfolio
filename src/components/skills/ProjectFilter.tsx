import { projects } from '@/data/projects'
import type { ProjectSlug } from '@/types'

interface ProjectFilterProps {
  message: string
  hasFocus: boolean
  pinned: ProjectSlug | null
  isLit: (slug: ProjectSlug) => boolean
  onPreview: (slug: ProjectSlug | null) => void
  onPin: (slug: ProjectSlug) => void
}

export function ProjectFilter({ message, hasFocus, pinned, isLit, onPreview, onPin }: ProjectFilterProps) {
  return (
    <div className="mt-8">
      <ul className="flex flex-wrap gap-2.5" aria-label="Highlight the stack of a project">
        {projects.map((project) => (
          <li key={project.slug}>
            <button
              type="button"
              data-project={project.slug}
              aria-pressed={pinned === project.slug}
              className={`node ${isLit(project.slug) ? 'node--lit' : hasFocus ? 'node--dim' : ''}`}
              onClick={() => onPin(project.slug)}
              onPointerEnter={(event) => event.pointerType === 'mouse' && onPreview(project.slug)}
              onPointerLeave={() => onPreview(null)}
              onFocus={() => onPreview(project.slug)}
              onBlur={() => onPreview(null)}
            >
              {project.name}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 min-h-12 text-sm text-muted sm:min-h-6" role="status">{message}</p>
    </div>
  )
}
