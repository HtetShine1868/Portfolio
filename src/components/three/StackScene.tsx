import { Environment, Lightformer } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import { StackPlates, type Pointer } from './StackPlates'

/** Studio reflections are rendered locally, so no HDR file is downloaded. */
function Studio() {
  return (
    <Environment resolution={128} frames={1}>
      <color attach="background" args={['#07080a']} />
      <Lightformer form="rect" intensity={3.2} position={[0, 5, 1]} rotation-x={Math.PI / 2} scale={[9, 4, 1]} />
      <Lightformer form="rect" intensity={4} color="#c8ff3e" position={[-5, -0.5, 1]} rotation-y={Math.PI / 2} scale={[6, 0.9, 1]} />
      <Lightformer form="rect" intensity={2.4} color="#dfe6ee" position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[7, 2.4, 1]} />
      <Lightformer form="rect" intensity={1.3} position={[1.5, -0.5, 6]} rotation-y={Math.PI} scale={[1.2, 7, 1]} />
      {/* A broad soft panel behind the camera side gives the plate tops something to mirror. */}
      <Lightformer form="rect" intensity={0.32} color="#aeb9c6" position={[0, 4, -4]} target={[0, 0, 0]} scale={[10, 5, 1]} />
      <Lightformer form="ring" intensity={1.6} color="#8fa3b8" position={[-2, 2, -5]} scale={3} />
    </Environment>
  )
}

export default function StackScene({ onFail }: { onFail: () => void }) {
  const host = useRef<HTMLDivElement>(null)
  const pointer = useRef<Pointer>({ x: 0, y: 0 })
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    // Stop rendering when the hero is off screen.
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true))
    if (host.current) observer.observe(host.current)
    return () => {
      window.removeEventListener('pointermove', move)
      observer.disconnect()
    }
  }, [])

  return (
    <div ref={host} className="scene-in size-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 10], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onFail, { once: true })}
      >
        <ambientLight intensity={0.15} />
        <directionalLight position={[3, 5, 4]} intensity={1.4} />
        <Studio />
        <StackPlates pointer={pointer} />
      </Canvas>
    </div>
  )
}
