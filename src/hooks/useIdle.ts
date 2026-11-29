import { useEffect, useState } from 'react'

/** Becomes true when the main thread is first idle, or after the timeout. */
export function useIdle(timeout = 1200): boolean {
  const [idle, setIdle] = useState(false)

  useEffect(() => {
    // Safari has no requestIdleCallback.
    if (typeof window.requestIdleCallback !== 'function') {
      const timer = window.setTimeout(() => setIdle(true), 300)
      return () => window.clearTimeout(timer)
    }
    const handle = window.requestIdleCallback(() => setIdle(true), { timeout })
    return () => window.cancelIdleCallback(handle)
  }, [timeout])

  return idle
}
