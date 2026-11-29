/** The storefront's stock safety, shown as the statement that enforces it. */
export function CodeVisual() {
  return (
    <div className="visual visual--code">
      <pre className="code-block" aria-label="SQL that takes stock only if enough is available">
        <code>
          <span className="code-line"><b>UPDATE</b> products</span>
          <span className="code-line"><b>SET</b>    stock = stock - :quantity,</span>
          <span className="code-line">       version = version + 1</span>
          <span className="code-line"><b>WHERE</b>  id = :productId</span>
          <span className="code-line"><b>AND</b>    active = <b>TRUE</b></span>
          <span className="code-line code-line--hot"><b>AND</b>    stock &gt;= :quantity</span>
        </code>
      </pre>
      <div className="race">
        <p className="race__setup">One item left. Two buyers press order.</p>
        <p className="race__result race__result--win">
          <span>Buyer A</span> <strong>201</strong> order created
        </p>
        <p className="race__result">
          <span>Buyer B</span> <strong>409</strong> out of stock
        </p>
        <p className="race__stock">Stock ends at 0, never below.</p>
      </div>
    </div>
  )
}
