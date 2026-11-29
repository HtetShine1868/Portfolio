import type { Project } from '@/types'
import { PhonesVisual } from './PhonesVisual'
import { RolesVisual } from './RolesVisual'
import { ScreensVisual } from './ScreensVisual'
import { SearchVisual } from './SearchVisual'

export function ProjectVisual({ project }: { project: Project }) {
  switch (project.variant) {
    case 'phones':
      return <PhonesVisual screenshots={project.screenshots} />
    case 'screens':
      return <ScreensVisual screenshots={project.screenshots} />
    case 'roles':
      return <RolesVisual />
    case 'search':
      return <SearchVisual />
  }
}
