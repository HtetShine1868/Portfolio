import type { CSSProperties } from 'react'
import { plateScale } from './stackShape'

const COUNT = 24
const SIGNAL = 15

/** The sculpture drawn with CSS 3D transforms, for small screens and no WebGL. */
export function StackFallback() {
  return (
    <div className="stack-css" aria-hidden="true">
      <div className="stack-css__body">
        {Array.from({ length: COUNT }, (_, index) => (
          <span
            key={index}
            className={`stack-css__plate ${index === SIGNAL ? 'stack-css__plate--signal' : ''}`}
            style={
              {
                '--z': index - (COUNT - 1) / 2,
                '--turn': `${index * 4.2}deg`,
                '--scale': plateScale(index, COUNT).toFixed(3),
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  )
}
