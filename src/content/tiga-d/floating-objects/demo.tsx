import type { Controls } from '@/lib/controls'
import { type ReactNode } from 'react'
import { Environment, Float, Lightformer } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'

const items: [string, [number, number, number], number][] = [['#f59e0b', [-1.9, 0.7, 0], 0.62], ['#ec4899', [1.7, 0.9, -0.6], 0.7], ['#14b8a6', [0.1, -0.2, 0.4], 0.85], ['#8b5cf6', [-1.3, -1.1, -0.3], 0.5], ['#84cc16', [1.8, -0.9, 0.3], 0.55]]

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

export default function FloatingObjects({ speed = 2, height = 1.4, spin = 1.2 }) {
  return (
    <Scene label="Floating Objects" at={[0, 0, 6]}>
      {items.map(([color, position, size], i) => (
        <Float key={color} speed={speed} floatIntensity={height} rotationIntensity={spin} position={position}>
          <mesh castShadow scale={size} rotation={[i, i * 2, 0]}>{[<torusGeometry key={0} args={[0.7, 0.3, 24, 48]} />, <icosahedronGeometry key={1} args={[1, 0]} />, <sphereGeometry key={2} args={[1, 48, 32]} />, <capsuleGeometry key={3} args={[0.5, 1, 12, 32]} />, <octahedronGeometry key={4} args={[1.1, 0]} />][i]}<meshPhysicalMaterial color={color} roughness={0.25} clearcoat={0.6} flatShading={i === 1 || i === 4} /></mesh>
        </Float>
      ))}
    </Scene>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: 0, max: 8, step: 0.5, default: 2 },
  height: { type: 'range', label: 'Jarak apung', min: 0, max: 5, step: 0.1, default: 1.4 },
  spin: { type: 'range', label: 'Putaran', min: 0, max: 5, step: 0.1, default: 1.2 },
} satisfies Controls
