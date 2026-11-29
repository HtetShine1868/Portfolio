import { startTransition, useEffect, useState } from 'react'
import { About } from '@/components/about/About'
import { Achievements } from '@/components/achievements/Achievements'
import { Contact } from '@/components/contact/Contact'
import { CheckoutDemo } from '@/components/demo/CheckoutDemo'
import { Hero } from '@/components/hero/Hero'
import { Journey } from '@/components/journey/Journey'
import { Work } from '@/components/projects/Work'
import { Skills } from '@/components/skills/Skills'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useHashScroll } from '@/hooks/useHashScroll'

/**
 * Paints the hero first, then renders the rest in interruptible slices so the
 * page stays responsive. A section link needs its target at once, so a URL with
 * a hash renders everything immediately.
 */
function useDeferredSections(): boolean {
  const [complete, setComplete] = useState(() => window.location.hash !== '')
  useEffect(() => startTransition(() => setComplete(true)), [])
  return complete
}

export function HomePage() {
  useDocumentTitle()
  useHashScroll()
  const complete = useDeferredSections()

  return (
    <>
      <Hero />
      {complete && (
        <>
          <About />
          <Work />
          <CheckoutDemo />
          <Skills />
          <Journey />
          <Achievements />
          <Contact />
        </>
      )}
    </>
  )
}
