import type { Controls } from '@/lib/controls'
import { type ReactNode, useRef } from 'react'
import { Environment, Lightformer, MarchingCube, MarchingCubes } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Color, type Group } from 'three'

const drops = ['#f59e0b', '#ec4899', '#22d3ee', '#84cc16'].map((c) => new Color(c))

function Drop({ i, spread }: { i: number; spread: number }) {
  const ref = useRef<Group>(null)
  useFrame(() => { const t = performance.now() / 1000 * (0.5 + i * 0.07); ref.current!.position.set(Math.sin(t + i * 2) * spread, Math.cos(t * 1.3 + i) * spread, Math.sin(t * 0.9 + i * 3) * spread * 0.6) })
  return <group ref={ref}><MarchingCube strength={0.9} subtract={14} color={drops[i % 4]} /></group>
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

export default function MarchingCubesDemo({ resolution = 44, spread = 0.3 }) {
  return (
    <Scene label="Marching Cubes" at={[0, 0, 5.4]}>
      <MarchingCubes key={resolution} resolution={resolution} maxPolyCount={24000} enableUvs={false} enableColors scale={2.1}><meshStandardMaterial vertexColors roughness={0.12} metalness={0.2} />{Array.from({ length: 7 }, (_, i) => <Drop key={i} i={i} spread={spread} />)}</MarchingCubes>
    </Scene>
  )
}

export const controls = {
  resolution: { type: 'range', label: 'Resolusi', min: 14, max: 72, step: 2, default: 44 },
  spread: { type: 'range', label: 'Sebaran', min: 0.05, max: 0.5, step: 0.01, default: 0.3 },
} satisfies Controls
