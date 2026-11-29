import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import type { SectionId } from '@/types'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { to: SectionId }

/** A real link to a home page section that scrolls smoothly when already there. */
export function SectionLink({ to, onClick, children, ...props }: Props) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { scrollTo } = useSmoothScroll()
  const hash = to === 'home' ? '' : `#${to}`

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (pathname !== '/' || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    event.preventDefault()
    navigate({ pathname: '/', hash }, { replace: true, state: { handled: true } })
    // Wait a frame so an open menu can release the scroll lock first.
    requestAnimationFrame(() => scrollTo(to === 'home' ? undefined : to, { focus: true }))
  }

  return (
    <Link {...props} to={{ pathname: '/', hash }} onClick={handleClick}>
      {children}
    </Link>
  )
}
