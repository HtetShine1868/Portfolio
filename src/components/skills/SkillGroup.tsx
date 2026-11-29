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
    <div className="grid gap-4 border-t border-line py-7 sm:grid-cols-[13rem_1fr] sm:gap-8">
      <div>
        <h3 className="text-2xl font-extrabold tracking-tight [font-stretch:112%]">{category.title}</h3>
        <p className="text-sm text-muted">{category.note}</p>
      </div>
      <ul className="flex flex-wrap content-start gap-2.5">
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
