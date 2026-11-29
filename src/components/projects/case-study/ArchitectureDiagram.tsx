import type { Architecture } from '@/types'

export function ArchitectureDiagram({ architecture }: { architecture: Architecture }) {
  return (
    <>
      <p className="prose-serif max-w-2xl">{architecture.summary}</p>
      <figure className="arch">
        <div className="arch__tiers">
          {architecture.tiers.map((tier) => (
            <div key={tier.title} className="arch__tier">
              <h3 className="arch__label">{tier.title}</h3>
              <ul>
                {tier.nodes.map((node) => (
                  <li key={node.name} className={`arch__node ${node.pending ? 'arch__node--pending' : ''}`}>
                    <strong>{node.name}</strong>
                    {node.note && <span>{node.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <figcaption>Based on: {architecture.source}.</figcaption>
      </figure>

      <h3 className="mt-14 text-2xl font-bold tracking-tight">{architecture.flowTitle}</h3>
      <ol className="flow">
        {architecture.flow.map((step) => (
          <li key={step.title}>
            <strong>{step.title}</strong>
            <span>{step.detail}</span>
          </li>
        ))}
      </ol>
    </>
  )
}
