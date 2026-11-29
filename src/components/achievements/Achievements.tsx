import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { RevealLines } from '@/components/ui/RevealLines'
import { achievements } from '@/data/achievements'

export function Achievements() {
  const [headline, ...rest] = achievements
  if (!headline) return null

  return (
    <section id="achievements" className="section-space" aria-labelledby="achievements-title">
      <div className="shell">
        <RevealLines id="achievements-title" className="title" lines={['Built together,', 'tested in public.']} />

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <article className="award lg:col-span-5">
            {headline.mark && (
              <p className="award__mark" aria-hidden="true">
                {headline.mark.value}
              </p>
            )}
            <h3 className="text-4xl font-extrabold tracking-tight [font-stretch:115%]">{headline.title}</h3>
            <p className="mt-1 text-xl font-semibold text-lime">{headline.context}</p>
            <p className="mt-4 max-w-sm text-muted">{headline.description}</p>
            {headline.projectSlug && (
              <Link to={`/work/${headline.projectSlug}`} className="mt-5 inline-flex items-center gap-2 font-semibold text-bright underline decoration-lime underline-offset-8">
                Read the case study <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            )}
          </article>

          <ul className="lg:col-span-6 lg:col-start-7">
            {rest.map((item) => {
              const body = (
                <>
                  <span>
                    <span className="ledger__title">{item.title}</span>
                    <span className="block text-sm font-semibold text-silver">{item.context}</span>
                    <span className="mt-2 block max-w-lg text-muted">{item.description}</span>
                  </span>
                  <ArrowUpRight className="ledger__arrow" aria-hidden="true" />
                </>
              )
              return (
                <li key={item.title}>
                  {item.projectSlug ? (
                    <Link to={`/work/${item.projectSlug}`} className="ledger">{body}</Link>
                  ) : (
                    <div className="ledger">{body}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
