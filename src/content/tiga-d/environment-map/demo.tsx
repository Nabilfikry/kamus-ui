import type { Controls } from '@/lib/controls'
import { type ReactNode } from 'react'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'

const rooms: Record<string, [string, string, string]> = { studio: ['#ffffff', '#e2e8f0', '#cbd5e1'], senja: ['#fb923c', '#e11d48', '#7c3aed'], neon: ['#22d3ee', '#f0abfc', '#a3e635'] }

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

export default function EnvironmentMap({ room = 'senja', intensity = 1.5, roughness = 0.08 }) {
  return (
    <Scene label="Environment Map">
      <Environment key={room} resolution={256} frames={1}>
        <mesh scale={20}><sphereGeometry /><meshBasicMaterial color="#2e2e40" side={1} /></mesh>
        <Lightformer form="rect" position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} intensity={intensity * 3} color={rooms[room][0]} />
        <Lightformer form="ring" position={[-5, 0, 3]} target={[0, 0, 0]} scale={3} intensity={intensity * 4} color={rooms[room][1]} />
        <Lightformer form="rect" position={[5, 0, 2]} target={[0, 0, 0]} scale={[1.5, 6, 1]} intensity={intensity * 4} color={rooms[room][2]} />
      </Environment>
      <mesh><torusKnotGeometry args={[0.85, 0.3, 180, 32]} /><meshStandardMaterial metalness={1} color="#c8c8c8" roughness={roughness} /></mesh>
      <OrbitControls autoRotate autoRotateSpeed={2} enableZoom={false} enablePan={false} />
    </Scene>
  )
}

export const controls = {
  room: { type: 'select', label: 'Lingkungan', options: ['studio', 'senja', 'neon'], default: 'senja' },
  intensity: { type: 'range', label: 'Terang', min: 0, max: 5, step: 0.1, default: 1.5 },
  roughness: { type: 'range', label: 'Kekasaran', min: 0, max: 1, step: 0.02, default: 0.08 },
} satisfies Controls
