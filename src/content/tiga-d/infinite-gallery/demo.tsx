import type { Controls } from '@/lib/controls'
import { type ReactNode, useEffect, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import type { Group } from 'three'

const colors = ['#f59e0b', '#be185d', '#0f766e', '#6d28d9', '#65a30d', '#c2410c', '#0369a1', '#a21caf']

function Wall({ curve, speed }: { curve: number; speed: number }) {
  const ref = useRef<Group>(null), at = useRef(0), pull = useRef(0), last = useRef<number | null>(null)
  const { gl } = useThree()
  useEffect(() => {
    const el = gl.domElement, down = (e: PointerEvent) => { last.current = e.clientX; el.setPointerCapture(e.pointerId) }, move = (e: PointerEvent) => { if (last.current !== null) { pull.current = (e.clientX - last.current) * 0.012; at.current += pull.current; last.current = e.clientX } }, up = () => { last.current = null }
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.style.touchAction = 'pan-y'
    return () => { el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up) }
  }, [gl])
  useFrame((_, delta) => {
    if (last.current === null) { pull.current *= 0.94; at.current += pull.current - delta * speed }
    const total = colors.length * 1.55
    ref.current!.children.forEach((c, i) => { const x = ((((i * 1.55 + at.current) % total) + total) % total) - total / 2; c.position.set(x, 0, -x * x * curve * 0.12); c.rotation.y = -x * curve * 0.24 })
  })
  return <group ref={ref}>{colors.map((color, i) => <group key={color}><mesh><planeGeometry args={[1.4, 2]} /><meshBasicMaterial color={color} side={2} /></mesh><mesh position={[0, -0.1 + (i % 3) * 0.2, 0.01]}>{i % 2 ? <circleGeometry args={[0.42, 40]} /> : <ringGeometry args={[0.25, 0.48, 40]} />}<meshBasicMaterial color="#fef3c7" /></mesh></group>)}</group>
}

/** Adegan dengan kamera, cahaya studio, dan pantulan lingkungan. */
function Scene({ children, label, at = [0, 1, 5], fov = 42, ground = '#17171f' }: { children: ReactNode; label: string; at?: [number, number, number]; fov?: number; ground?: string }) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <Canvas role="img" aria-label={label} shadows="percentage" dpr={[1, 1.5]} frameloop={still ? 'demand' : 'always'} camera={{ position: at, fov }} style={{ background: ground }}>
      <ambientLight intensity={0.5} />
      <directionalLight castShadow position={[3, 6, 4]} intensity={2} shadow-mapSize={[1024, 1024]} />
      <Environment resolution={128} frames={1}>
        <Lightformer position={[0, 5, -4]} scale={[10, 5, 1]} intensity={2.5} />
        <Lightformer position={[-6, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} intensity={2} color="#ffd6a5" />
        <Lightformer position={[6, 1, 1]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} intensity={2} color="#a5d8ff" />
      </Environment>
      {children}
    </Canvas>
  )
}

export default function InfiniteGallery({ curve = 1, speed = 0.4 }) {
  return (
    <Scene label="3D Infinite Gallery" at={[0, 0, 4.6]}>
      <Wall curve={curve} speed={speed} />
    </Scene>
  )
}

export const controls = {
  curve: { type: 'range', label: 'Lengkungan', min: -1.5, max: 2.5, step: 0.1, default: 1 },
  speed: { type: 'range', label: 'Kecepatan', min: -2, max: 2, step: 0.1, default: 0.4 },
} satisfies Controls
