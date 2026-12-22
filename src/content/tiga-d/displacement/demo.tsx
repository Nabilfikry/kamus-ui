import type { Controls } from '@/lib/controls'
import { type ReactNode } from 'react'
import { Environment, Lightformer, MeshDistortMaterial } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'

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

export default function Displacement({ distort = 0.45, speed = 2, color = '#a855f7' }) {
  return (
    <Scene label="Displacement Sphere" at={[0, 0, 5]}>
      <mesh castShadow><icosahedronGeometry args={[1.35, 40]} /><MeshDistortMaterial color={color} distort={distort} speed={speed} roughness={0.12} metalness={0.3} clearcoat={1} /></mesh>
    </Scene>
  )
}

export const controls = {
  distort: { type: 'range', label: 'Kekuatan', min: 0, max: 1, step: 0.05, default: 0.45 },
  speed: { type: 'range', label: 'Kecepatan', min: 0, max: 8, step: 0.5, default: 2 },
  color: { type: 'color', label: 'Warna', default: '#a855f7' },
} satisfies Controls
