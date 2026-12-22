import type { Controls } from '@/lib/controls'
import { type ReactNode } from 'react'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'

/** Adegan dengan kamera, cahaya studio, dan pantulan lingkungan. */
function Scene({ children, label, at = [0, 1, 5], fov = 42, ground = '#17171f' }: { children: ReactNode; label: string; at?: [number, number, number]; fov?: number; ground?: string }) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <Canvas role="img" aria-label={label} shadows="percentage" dpr={[1, 1.5]} frameloop={still ? 'demand' : 'always'} camera={{ position: at, fov }} style={{ background: ground }}>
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

export default function PbrMaterial({ metalness = 1, clearcoat = 0, color = '#eab308' }) {
  return (
    <Scene label="PBR Material" at={[0, 0, 7]}>
      {[0, 1, 2, 3, 4].map((i) => <mesh key={i} castShadow position={[(i - 2) * 1.25, 0.45, 0]}><sphereGeometry args={[0.55, 48, 32]} /><meshPhysicalMaterial color={color} metalness={metalness} roughness={i / 4} clearcoat={clearcoat} clearcoatRoughness={0.05} /></mesh>)}
      {[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[(i - 2) * 1.25, -0.85, 0]}><sphereGeometry args={[0.55, 48, 32]} /><meshPhysicalMaterial color={color} metalness={i / 4} roughness={0.2} clearcoat={clearcoat} /></mesh>)}
      <OrbitControls enableZoom={false} enablePan={false} />
    </Scene>
  )
}

export const controls = {
  metalness: { type: 'range', label: 'Logam di baris atas', min: 0, max: 1, step: 0.05, default: 1 },
  clearcoat: { type: 'range', label: 'Lapisan bening', min: 0, max: 1, step: 0.05, default: 0 },
  color: { type: 'color', label: 'Warna', default: '#eab308' },
} satisfies Controls
