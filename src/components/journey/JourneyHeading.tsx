import { RevealLines } from '@/components/ui/RevealLines'

export function JourneyHeading() {
  return (
    <header className="shell">
      <RevealLines id="journey-title" className="title journey-title" lines={['One layer', 'at a time.']} />
      <p className="mt-4 max-w-sm text-muted">The order I learned things in, and where each one shows up in my work.</p>
    </header>
  )
}
