import type { Controls } from '@/lib/controls'
import { type ReactNode, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'

const colors = ['#f59e0b', '#ec4899', '#14b8a6', '#8b5cf6']

function Tile({ x, z, lift, reach }: { x: number; z: number; lift: number; reach: number }) {
  const ref = useRef<Mesh>(null)
  useFrame(({ raycaster }, delta) => {
    const o = raycaster.ray.origin, d = raycaster.ray.direction, k = d.y ? -o.y / d.y : 0
    const near = Math.exp(-((o.x + d.x * k - x) ** 2 + (o.z + d.z * k - z) ** 2) / reach)
    ref.current!.position.y += (near * lift - ref.current!.position.y) * Math.min(1, delta * 9)
  })
  return <mesh ref={ref} position={[x, 0, z]}><boxGeometry args={[0.52, 0.9, 0.52]} /><meshStandardMaterial color={colors[Math.abs(Math.round(x + z * 2)) % 4]} roughness={0.45} /></mesh>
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

export default function Raycasting({ lift = 1, reach = 0.9 }) {
  return (
    <Scene label="Raycasting" at={[4, 4.4, 5]}>
      <group>{Array.from({ length: 81 }, (_, i) => <Tile key={i} x={((i % 9) - 4) * 0.58} z={(Math.floor(i / 9) - 4) * 0.58} lift={lift} reach={reach} />)}</group>
    </Scene>
  )
}

export const controls = {
  lift: { type: 'range', label: 'Tinggi angkat', min: 0, max: 2.5, step: 0.1, default: 1 },
  reach: { type: 'range', label: 'Jangkauan', min: 0.1, max: 4, step: 0.1, default: 0.9 },
} satisfies Controls
