import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { Color, Group, InstancedMesh, MathUtils, Mesh, Object3D, PointLight } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { plateScale } from './stackShape'

const COUNT = 38
const GAP = 0.118
const SIZE = 2.25
const THICKNESS = 0.07
const LIME = new Color('#c8ff3e')

export interface Pointer {
  x: number
  y: number
}

export function StackPlates({ pointer }: { pointer: RefObject<Pointer> }) {
  const group = useRef<Group>(null)
  const plates = useRef<InstancedMesh>(null)
  const signal = useRef<Mesh>(null)
  const glow = useRef<PointLight>(null)
  const state = useRef({ x: 0, y: 0, time: 0 })
  const dummy = useMemo(() => new Object3D(), [])
  const geometry = useMemo(() => new RoundedBoxGeometry(SIZE, THICKNESS, SIZE, 3, 0.03), [])
  const height = useThree((three) => three.viewport.height)
  const width = useThree((three) => three.viewport.width)
  // Leaves clear air above and below, including the navigation bar.
  const fit = Math.min(height / 7.4, width / 4.5)

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((_, delta) => {
    const mesh = plates.current
    if (!mesh || !group.current || !signal.current || !glow.current) return
    const now = state.current
    const step = Math.min(delta, 1 / 30)
    now.time += step
    now.x = MathUtils.damp(now.x, pointer.current.x, 3, step)
    now.y = MathUtils.damp(now.y, pointer.current.y, 3, step)

    // Plates drop into place once, from a wider spread.
    const intro = 1 - Math.pow(1 - Math.min(now.time / 2.2, 1), 4)
    const twist = 0.058 + now.x * 0.045 + Math.sin(now.time * 0.35) * 0.014 + (1 - intro) * 0.22
    const travelling = Math.floor((now.time * 8) % (COUNT + 14))

    for (let i = 0; i < COUNT; i++) {
      const y = (i - (COUNT - 1) / 2) * GAP * (1 + (1 - intro) * 1.6)
      const breathe = Math.sin(now.time * 1.1 - i * 0.22) * 0.018
      const scale = plateScale(i, COUNT) + breathe
      const isSignal = i === travelling
      dummy.position.set(0, y, 0)
      dummy.rotation.set(0, (i - COUNT / 2) * twist + now.time * 0.13, 0)
      dummy.scale.set(scale, isSignal ? 0.001 : 1, scale)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
      if (isSignal) {
        signal.current.position.copy(dummy.position)
        signal.current.rotation.copy(dummy.rotation)
        signal.current.scale.set(scale * 1.012, 1, scale * 1.012)
        glow.current.position.set(0, y, 1.9)
      }
    }
    mesh.instanceMatrix.needsUpdate = true
    const lit = travelling < COUNT
    signal.current.visible = lit
    glow.current.intensity = MathUtils.damp(glow.current.intensity, lit ? 5 : 0, 5, step)

    group.current.rotation.set(0.3 - now.y * 0.2, now.x * 0.35, -0.2 + now.x * 0.05)
    group.current.position.y = Math.sin(now.time * 0.7) * 0.09
  })

  return (
    <group scale={fit}>
      <group ref={group}>
        <instancedMesh ref={plates} args={[geometry, undefined, COUNT]} frustumCulled={false}>
          <meshStandardMaterial color="#c3c9d1" metalness={1} roughness={0.15} envMapIntensity={1.1} />
        </instancedMesh>
        <mesh ref={signal} geometry={geometry}>
          {/* Black base so the plate renders as exactly the accent colour. */}
          <meshStandardMaterial color="#000000" emissive={LIME} emissiveIntensity={0.92} roughness={1} toneMapped={false} />
        </mesh>
        <pointLight ref={glow} color={LIME} intensity={0} distance={5} />
      </group>
    </group>
  )
}
