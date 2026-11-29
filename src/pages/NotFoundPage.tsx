import { ButtonLink } from '@/components/ui/Button'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('Page not found')
  return (
    <section className="shell flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <h1 className="display text-[clamp(3rem,10vw,9rem)]">No such page.</h1>
      <p className="mt-6 max-w-md text-lg text-muted">The address may be mistyped, or the page has moved. The work is still where you left it.</p>
      <ButtonLink to="/" className="mt-8">Go to the home page</ButtonLink>
    </section>
  )
}
