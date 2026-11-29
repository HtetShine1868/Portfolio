import { Play, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useReducedMotionPreference } from '@/hooks/useMediaQuery'
import { simulateCheckout, type Scenario } from '@/utils/checkoutSim'

const scenarios: Array<{ id: Scenario; label: string }> = [
  { id: 'last-item', label: 'Two buyers, one item' },
  { id: 'double-click', label: 'Double click on “Place order”' },
]

/** Visitors can watch the checkout rules hold, then switch them off. */
export function CheckoutDemo() {
  const reduced = useReducedMotionPreference()
  const [scenario, setScenario] = useState<Scenario>('last-item')
  const [guarded, setGuarded] = useState(true)
  /** Steps revealed so far. Null until the first run. */
  const [shown, setShown] = useState<number | null>(null)
  const result = simulateCheckout(scenario, guarded)
  const total = result.steps.length
  const done = shown === total
  const current = shown ? result.steps[shown - 1] : undefined

  useEffect(() => {
    if (shown === null || shown >= total) return
    const timer = window.setTimeout(() => setShown(shown + 1), shown === 0 ? 150 : 800)
    return () => window.clearTimeout(timer)
  }, [shown, total])

  // Changing the setup clears the old run.
  const choose = (next: Scenario) => {
    setScenario(next)
    setShown(null)
  }

  return (
    <section id="demo" className="demo" aria-labelledby="demo-title">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 id="demo-title" className="title">Try to break my checkout</h2>
          <p className="mt-4 max-w-md text-muted">
            Pick a failure and run it. Then turn the protection off and see what it was preventing. This is a
            browser simulation of the rules in my e-commerce back end.
          </p>

          <fieldset className="mt-7">
            <legend className="text-sm font-semibold text-silver">What goes wrong</legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {scenarios.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`node ${scenario === item.id ? 'node--lit' : ''}`}
                  aria-pressed={scenario === item.id}
                  onClick={() => choose(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            role="switch"
            aria-checked={guarded}
            className="switch mt-6"
            onClick={() => {
              setGuarded(!guarded)
              setShown(null)
            }}
          >
            <span className="switch__track" aria-hidden="true" />
            Protection {guarded ? 'on' : 'off'}
          </button>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" className="demo__run" onClick={() => setShown(reduced ? total : 0)}>
              {shown === null ? <Play className="size-4" aria-hidden="true" /> : <RotateCcw className="size-4" aria-hidden="true" />}
              {shown === null ? 'Run it' : 'Run it again'}
            </button>
            <Link to="/work/ecommerce-platform" className="text-sm font-semibold text-bright underline decoration-lime underline-offset-8">
              How the real one works
            </Link>
          </div>
        </div>

        <div className="demo__screen lg:col-span-6 lg:col-start-7">
          <dl className="grid grid-cols-2 gap-3">
            <div className="demo__count">
              <dt>Stock left</dt>
              <dd className={current && current.stock < 0 ? 'text-alert' : ''}>{current ? current.stock : result.startStock}</dd>
            </div>
            <div className="demo__count">
              <dt>Orders created</dt>
              <dd className={done && !result.safe ? 'text-alert' : ''}>{current ? current.orders : 0}</dd>
            </div>
          </dl>

          <ol className="demo__log" aria-live="polite">
            {result.steps.slice(0, shown ?? 0).map((entry, index) => (
              <li key={`${scenario}-${guarded}-${index}`} className={`demo__step demo__step--${entry.tone}`}>
                <strong>{entry.actor}</strong>
                <span>{entry.action}</span>
                <em>{entry.result}</em>
              </li>
            ))}
          </ol>
          {shown === null && <p className="text-muted">Press “Run it” to send the requests.</p>}
          <p role="status" className={`demo__verdict ${result.safe ? 'text-lime' : 'text-alert'}`}>
            {done ? result.verdict : ''}
          </p>
        </div>
      </div>
    </section>
  )
}
