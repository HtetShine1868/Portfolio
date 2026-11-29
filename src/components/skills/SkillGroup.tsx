import { TechIcon } from '@/components/ui/TechIcon'
import type { SkillCategory } from '@/types'

interface SkillGroupProps {
  category: SkillCategory
  pinned: string | null
  isLit: (skill: string) => boolean
  hasFocus: boolean
  onPreview: (skill: string | null) => void
  onPin: (skill: string) => void
}

export function SkillGroup({ category, pinned, isLit, hasFocus, onPreview, onPin }: SkillGroupProps) {
  return (
    <div className="border-t border-line py-6">
      <div>
        <h3 className="text-lg font-bold tracking-tight">{category.title}</h3>
        <p className="text-sm text-muted">{category.note}</p>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <li key={skill.name}>
            <button
              type="button"
              className={`chip ${isLit(skill.name) ? 'chip--lit' : hasFocus ? 'chip--dim' : ''}`}
              data-skill={skill.name}
              aria-pressed={pinned === skill.name}
              onClick={() => onPin(skill.name)}
              onPointerEnter={(event) => event.pointerType === 'mouse' && onPreview(skill.name)}
              onPointerLeave={() => onPreview(null)}
              onFocus={() => onPreview(skill.name)}
              onBlur={() => onPreview(null)}
            >
              <TechIcon name={skill.icon} className="size-[1.05rem]" />
              {skill.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
