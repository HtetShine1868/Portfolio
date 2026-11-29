import type { Project } from '@/types'
import { PhonesVisual } from './PhonesVisual'
import { RolesVisual } from './RolesVisual'
import { ScreensVisual } from './ScreensVisual'

export function ProjectVisual({ project }: { project: Project }) {
  switch (project.variant) {
    case 'phones':
      return <PhonesVisual screenshots={project.screenshots} />
    case 'screens':
      return <ScreensVisual screenshots={project.screenshots} />
    case 'roles':
      return <RolesVisual />
  }
}
