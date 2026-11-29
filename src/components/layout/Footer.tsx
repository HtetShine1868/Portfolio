import { ArrowUp } from 'lucide-react'
import { profile } from '@/data/profile'
import { SectionLink } from './SectionLink'

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="shell flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
        </p>
        <p>Designed and built with React, Three.js and care.</p>
        <SectionLink to="home" className="inline-flex items-center gap-2 text-bright hover:text-lime">
          Back to top <ArrowUp className="size-4" aria-hidden="true" />
        </SectionLink>
      </div>
    </footer>
  )
}
