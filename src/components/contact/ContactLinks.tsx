import { ArrowDownToLine, Mail } from 'lucide-react'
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
    <ul className="mt-6 flex flex-wrap gap-3">
      {rows
        .filter((row) => row.href)
        .map((row) => (
          <li key={row.label} className="max-w-full">
            <a
              href={row.href}
              className="contact-link"
              {...(row.download ? { download: true } : row.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-lime">{row.icon}</span>
              <span className="min-w-0">
                <span className="block font-bold leading-tight">{row.label}</span>
                <span className="block truncate text-sm">{row.value}</span>
              </span>
            </a>
          </li>
        ))}
    </ul>
  )
}
