import { lazy, Suspense, useCallback, useState } from 'react'
import { useIdle } from '@/hooks/useIdle'
import { SceneBoundary } from '@/components/three/SceneBoundary'
import { StackFallback } from '@/components/three/StackFallback'
import { useDesktop, useReducedMotionPreference } from '@/hooks/useMediaQuery'
import { supportsWebGL } from '@/utils/webgl'

const StackScene = lazy(() => import('@/components/three/StackScene'))

export function HeroVisual() {
  const desktop = useDesktop()
  const reduced = useReducedMotionPreference()
  const [failed, setFailed] = useState(false)
  const fail = useCallback(() => setFailed(true), [])
  // The text paints first; three.js loads once the browser has a quiet moment.
  const idle = useIdle()
  const wants3d = desktop && !reduced && !failed
  const fallback = <StackFallback />

  let visual = fallback
  if (wants3d && !idle) visual = <></>
  else if (wants3d && supportsWebGL()) {
    visual = (
      <SceneBoundary fallback={fallback}>
        <Suspense fallback={null}>
          <StackScene onFail={fail} />
        </Suspense>
      </SceneBoundary>
    )
  }

  return (
    <div className="hero__visual">
      <div className="hero__glow" aria-hidden="true" />
      {visual}
    </div>
  )
}
