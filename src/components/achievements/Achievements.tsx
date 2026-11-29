import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { RevealLines } from '@/components/ui/RevealLines'
import { education, hackathonCount, hackathons } from '@/data/achievements'

export function Achievements() {
  return (
    <section id="achievements" className="section-space" aria-labelledby="achievements-title">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <RevealLines id="achievements-title" className="title" lines={[`${hackathonCount} hackathons`, 'so far.']} />
          <div className="education">
            <h3 className="text-sm font-semibold text-muted">Education</h3>
            <p className="mt-2 text-xl font-bold leading-snug text-bright">{education.school}</p>
            <p className="mt-2 text-muted">{education.detail}</p>
          </div>
        </div>

        <ul className="lg:col-span-6 lg:col-start-7">
          {hackathons.map((item) => (
            <li key={item.event} className="award">
              <p className="award__result">{item.result}</p>
              <h3 className="mt-1 font-semibold text-silver">{item.event}</h3>
              {item.detail && <p className="mt-3 max-w-lg text-muted">{item.detail}</p>}
              {item.projectSlug && (
                <Link to={`/work/${item.projectSlug}`} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-bright underline decoration-lime underline-offset-8">
                  Read the case study <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
