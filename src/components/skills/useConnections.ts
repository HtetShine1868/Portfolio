import { useCallback, useLayoutEffect, useState, type RefObject } from 'react'

/**
 * Measures curves from each highlighted technology to each highlighted project.
 * Elements opt in with data-skill and data-project attributes.
 */
export function useConnections(
  root: RefObject<HTMLElement | null>,
  pairs: Array<[skill: string, project: string]>,
  enabled: boolean,
): string[] {
  const [paths, setPaths] = useState<string[]>([])
  const key = pairs.map((pair) => pair.join('>')).join('|')

  const measure = useCallback(() => {
    const host = root.current
    if (!host || !enabled) return setPaths([])
    const origin = host.getBoundingClientRect()
    const find = (attribute: string, value: string) =>
      host.querySelector<HTMLElement>(`[${attribute}="${CSS.escape(value)}"]`)?.getBoundingClientRect()

    setPaths(
      pairs.flatMap(([skill, project]) => {
        const from = find('data-skill', skill)
        const to = find('data-project', project)
        if (!from || !to) return []
        const x1 = from.right - origin.left
        const y1 = from.top + from.height / 2 - origin.top
        const x2 = to.left - origin.left
        const y2 = to.top + to.height / 2 - origin.top
        const bend = Math.max((x2 - x1) * 0.55, 40)
        return [`M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`]
      }),
    )
    // The pair list is compared by value through `key`.
  }, [key, enabled, root])

  useLayoutEffect(() => {
    measure()
    if (!enabled || !pairs.length) return
    // The project panel is sticky, so positions move while scrolling.
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [measure, enabled, pairs.length])

  return paths
}
