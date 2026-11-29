const criteria = ['max price: 5,000 MMK', 'available now', 'sort: lowest price']

/** SaveBite's idea in one picture: a sentence becomes a database search. */
export function SearchVisual() {
  return (
    <div className="visual visual--search">
      <p className="search__ask">Show me food under 5,000 MMK</p>
      <ol>
        <li>
          <strong>Gemini reads the request</strong>
          <span className="search__chips">
            {criteria.map((item) => <span key={item}>{item}</span>)}
          </span>
        </li>
        <li>
          <strong>The back end checks it</strong>
          <span>Only valid criteria reach the search.</span>
        </li>
        <li>
          <strong>PostgreSQL answers</strong>
          <span>Real promotions that are in stock and on time.</span>
        </li>
      </ol>
    </div>
  )
}
