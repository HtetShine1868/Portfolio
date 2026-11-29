import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { navItems, profile } from '@/data/profile'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import type { SectionId } from '@/types'
import { SectionLink } from './SectionLink'

interface MobileMenuProps {
  open: boolean
  active: SectionId | null
  onClose: () => void
  onNavigate: () => void
}

export function MobileMenu({ open, active, onClose, onNavigate }: MobileMenuProps) {
  const { setLocked } = useSmoothScroll()
  const firstLink = useRef<HTMLUListElement>(null)

  useEffect(() => {
    if (!open) return
    setLocked(true)
    // Keep focus and assistive technology inside the menu and its toggle.
    const outside = [document.getElementById('main'), document.querySelector('footer')]
    outside.forEach((element) => element?.setAttribute('inert', ''))
    firstLink.current?.querySelector('a')?.focus({ preventScroll: true })
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      setLocked(false)
      outside.forEach((element) => element?.removeAttribute('inert'))
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, setLocked])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          className="fixed inset-0 z-[65] flex flex-col justify-between overflow-y-auto bg-ink pb-8 pt-24 lg:hidden"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        >
          <nav aria-label="Main" className="shell">
            <ul ref={firstLink}>
              {navItems.map((item, index) => (
                <motion.li
                  key={item.id}
                  className="border-b border-line"
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.18 + index * 0.05 }}
                >
                  <SectionLink
                    to={item.id}
                    onClick={onNavigate}
                    aria-current={active === item.id ? 'location' : undefined}
                    className={`display block py-3 text-[clamp(1.9rem,10vw,3.5rem)] ${active === item.id ? '!text-lime' : ''}`}
                  >
                    {item.label}
                  </SectionLink>
                </motion.li>
              ))}
            </ul>
          </nav>
          <p className="shell mt-8 text-sm text-muted">
            {profile.firstName} {profile.lastName}.{' '}
            <a className="text-bright underline decoration-lime underline-offset-4" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
