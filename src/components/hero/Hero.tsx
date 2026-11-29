import { ButtonLink } from '@/components/ui/Button'
import { profile } from '@/data/profile'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import type { SectionId } from '@/types'
import type { CSSProperties, MouseEvent } from 'react'
import { HeroHighlights } from './HeroHighlights'
import { HeroVisual } from './HeroVisual'

export function Hero() {
  const { scrollTo } = useSmoothScroll()
  const jump = (id: SectionId) => (event: MouseEvent) => {
    event.preventDefault()
    scrollTo(id, { focus: true })
  }

  return (
    <section id="home" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <HeroVisual />

      <div className="shell hero__content">
        <p className="hero__step flex items-center gap-3 text-sm font-medium text-silver" style={{ '--step': 0 } as CSSProperties}>
          <span className="status-dot" aria-hidden="true" />
          {profile.status}
        </p>

        <h1 id="hero-title" className="mt-6 lg:mt-8">
          <span className="hero__step block text-lg font-medium text-muted lg:text-xl" style={{ '--step': 1 } as CSSProperties}>
            Hello, I&rsquo;m
          </span>
          <span className="display hero__name">
            <span className="hero__line">{profile.firstName}</span>{' '}
            <span className="hero__line hero__line--second">
              <span className="hero__sheen">{profile.lastName}</span>
              <span className="text-lime">.</span>
            </span>
          </span>
        </h1>

        <div className="hero__step mt-7 grid gap-6 sm:grid-cols-[minmax(0,24rem)_auto] sm:items-end sm:gap-12 lg:mt-10" style={{ '--step': 3 } as CSSProperties}>
          <p className="text-[clamp(1.15rem,1.6vw,1.5rem)] font-medium leading-tight text-bright">{profile.statement}</p>
          <ul className="text-sm font-medium leading-7 text-muted">
            {profile.roles.map((role) => (
              <li key={role} className="flex items-center gap-3">
                <span className="h-px w-5 bg-lime" aria-hidden="true" />
                {role}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__step mt-9 flex flex-wrap gap-3" style={{ '--step': 4 } as CSSProperties}>
          <ButtonLink to="/#work" down onClick={jump('work')}>Explore my work</ButtonLink>
          <ButtonLink to="/#contact" variant="outline" onClick={jump('contact')}>Let&rsquo;s connect</ButtonLink>
          {profile.cvUrl && (
            <a href={profile.cvUrl} download className="self-center px-2 font-semibold text-bright underline decoration-lime underline-offset-8">
              Download CV
            </a>
          )}
        </div>
      </div>

      <HeroHighlights />
    </section>
  )
}
