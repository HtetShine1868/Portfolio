import { ArrowUpRight } from 'lucide-react'
import { TechIcon } from '@/components/ui/TechIcon'
import type { Project } from '@/types'

export function RepositoryLinks({ project }: { project: Project }) {
  return (
    <ul className="border-t border-line">
      {project.repositories.map((repo) => (
        <li key={repo.url} className="border-b border-line">
          <a href={repo.url} target="_blank" rel="noreferrer" className="group flex items-center gap-4 py-5 text-xl font-bold text-bright hover:text-lime">
            <TechIcon name="github" className="size-6" />
            <span className="flex-1">{repo.label}</span>
            <ArrowUpRight className="size-5 transition-transform duration-500 ease-out-expo group-hover:rotate-45" aria-hidden="true" />
          </a>
        </li>
      ))}
      <li className="border-b border-line py-5">
        {project.demoUrl ? (
          <a href={project.demoUrl} target="_blank" rel="noreferrer" className="flex items-center justify-between text-xl font-bold text-bright hover:text-lime">
            Open the live demo <ArrowUpRight className="size-5" aria-hidden="true" />
          </a>
        ) : (
          <p className="text-muted">A live demo link has not been added yet.</p>
        )}
      </li>
    </ul>
  )
}
