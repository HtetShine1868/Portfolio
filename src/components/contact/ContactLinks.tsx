import { ArrowDownToLine, ArrowUpRight, Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import { TechIcon } from '@/components/ui/TechIcon'
import { profile } from '@/data/profile'

interface Row {
  label: string
  value: string
  href: string
  icon: ReactNode
  download?: boolean
}

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export function ContactLinks() {
  const rows: Row[] = [
    { label: 'Email', value: profile.email, href: profile.email && `mailto:${profile.email}`, icon: <Mail className="size-5" aria-hidden="true" /> },
    { label: 'GitHub', value: strip(profile.github), href: profile.github, icon: <TechIcon name="github" /> },
    { label: 'LinkedIn', value: strip(profile.linkedin), href: profile.linkedin, icon: <span className="text-sm font-black" aria-hidden="true">in</span> },
    { label: 'Download CV', value: profile.cvUrl ? 'PDF' : '', href: profile.cvUrl, icon: <ArrowDownToLine className="size-5" aria-hidden="true" />, download: true },
  ]

  return (
    <ul className="border-t border-ink/25">
      {rows.map((row) => {
        const inner = (
          <>
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-lime">{row.icon}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-bold leading-tight">{row.label}</span>
              <span className="block truncate text-sm">{row.href ? row.value : 'Not added yet'}</span>
            </span>
            {row.href && <ArrowUpRight className="size-5 transition-transform duration-500 ease-out-expo group-hover:rotate-45" aria-hidden="true" />}
          </>
        )
        return (
          <li key={row.label} className="border-b border-ink/25">
            {row.href ? (
              <a
                href={row.href}
                className="group flex items-center gap-4 py-4 transition-[padding] duration-500 ease-out-expo hover:pl-3"
                {...(row.download ? { download: true } : row.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {inner}
              </a>
            ) : (
              <div className="flex items-center gap-4 py-4">{inner}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
