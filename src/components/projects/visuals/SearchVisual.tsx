import { useState, type CSSProperties } from 'react'

/** The criteria match what SaveBite's rule-based parser reads from each sentence. */
const examples = [
  { ask: 'Show me food under 5,000 MMK', criteria: ['Max price 5,000 MMK', 'Available now', 'Lowest price first'] },
  { ask: 'Find cheap bakery items near me', criteria: ['Category: bakery', 'Near me', 'Available now', 'Lowest price first'] },
  { ask: 'What promotions are ending soon?', criteria: ['Ending soon', 'Available now', 'Soonest first'] },
]

/** Pick a sentence and watch it become a database search. */
export function SearchVisual() {
  const [active, setActive] = useState(0)

  return (
    <div className="visual search">
      <p className="search__label">Ask SaveBite something</p>
      <ul className="search__asks">
        {examples.map((example, index) => (
          <li key={example.ask}>
            <button type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
              {example.ask}
            </button>
          </li>
        ))}
      </ul>
      <div className="search__result" aria-live="polite">
        <p className="search__label">It searches for</p>
        <ul key={active} className="search__chips">
          {examples[active]?.criteria.map((item, index) => (
            <li key={item} style={{ animationDelay: `${index * 90}ms` } as CSSProperties}>{item}</li>
          ))}
        </ul>
        <p className="search__note">Results come only from real promotions in the database.</p>
      </div>
    </div>
  )
}
