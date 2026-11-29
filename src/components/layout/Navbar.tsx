import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { navItems, profile } from '@/data/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useDesktop } from '@/hooks/useMediaQuery'
import type { SectionId } from '@/types'
import { MobileMenu } from './MobileMenu'
import { SectionLink } from './SectionLink'

const sectionIds: SectionId[] = navItems.map((item) => item.id)

export function Navbar() {
  const { pathname } = useLocation()
  const desktop = useDesktop()
  const onHome = pathname === '/'
  const section = useActiveSection(sectionIds, onHome)
  // Case study pages belong to "Work".
  const active: SectionId | null = onHome ? section : pathname.startsWith('/work/') ? 'work' : null
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname, desktop])

  const close = () => {
    setOpen(false)
    toggleRef.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70]">
        <div
          className={`absolute inset-0 border-b transition-all duration-500 ${
            scrolled && !open ? 'border-line bg-ink/92 backdrop-blur-xl' : 'border-transparent'
          }`}
          aria-hidden="true"
        />
        <div className="shell relative flex h-18 items-center justify-between lg:h-20">
          <SectionLink to="home" className="group flex items-center gap-3" aria-label={`${profile.monogram}, ${profile.firstName} ${profile.lastName}, home`}>
            <span className="grid gap-[3px]" aria-hidden="true">
              <span className="h-1 w-7 -rotate-12 rounded-full bg-silver transition-transform duration-500 ease-out-expo group-hover:rotate-0" />
              <span className="h-1 w-7 rounded-full bg-lime" />
              <span className="h-1 w-7 rotate-12 rounded-full bg-silver transition-transform duration-500 ease-out-expo group-hover:rotate-0" />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-bright [font-stretch:125%]">{profile.monogram}</span>
          </SectionLink>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center">
              {navItems.map((item) => (
                <li key={item.id}>
                  <SectionLink
                    to={item.id}
                    aria-current={active === item.id ? 'location' : undefined}
                    className={`group relative block px-4 py-2 text-sm font-medium transition-colors ${
                      active === item.id ? 'text-bright' : 'text-muted hover:text-bright'
                    }`}
                  >
                    <span className="relative block overflow-hidden">
                      <span className="block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">{item.label}</span>
                      <span className="absolute inset-0 block translate-y-full text-lime transition-transform duration-500 ease-out-expo group-hover:translate-y-0" aria-hidden="true">
                        {item.label}
                      </span>
                    </span>
                    {active === item.id && (
                      <motion.span layoutId="nav-active" className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-lime" />
                    )}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          {profile.cvUrl && (
            <a href={profile.cvUrl} download className="hidden rounded-full bg-lime px-4 py-2 text-sm font-bold text-ink lg:block">
              CV
            </a>
          )}

          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line text-bright lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => (open ? close() : setOpen(true))}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </header>
      <MobileMenu open={open && !desktop} active={active} onClose={close} onNavigate={() => setOpen(false)} />
    </>
  )
}
