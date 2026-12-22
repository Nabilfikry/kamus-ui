import type { Controls } from '@/lib/controls'
import { type ReactNode } from 'react'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'

const trunks = Array.from({ length: 70 }, (_, i) => ({ x: ((i * 61.8) % 14) - 7, z: 3 - ((i * 38.2) % 20), h: 4 + (i % 5) * 0.6, r: 0.08 + (i % 4) * 0.035 })).filter(({ x, z }) => Math.abs(x) > 0.7 || z < -8)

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

export default function FogDepth({ near = 1, far = 13, color = '#a8b5b2' }) {
  return (
    <Scene label="3D Fog" at={[0, 0.2, 5]}>
      <fog key={color} attach="fog" args={[color, near, near + far]} /><color key={`b${color}`} attach="background" args={[color]} />
      {trunks.map(({ x, z, h, r }) => <mesh key={`${x}${z}`} position={[x, h / 2 - 1, z]}><cylinderGeometry args={[r * 0.6, r, h, 10]} /><meshStandardMaterial color="#292524" roughness={1} envMapIntensity={0.2} /></mesh>)}
      <mesh rotation-x={-Math.PI / 2} position-y={-1}><planeGeometry args={[60, 60]} /><meshStandardMaterial color="#44403c" roughness={1} envMapIntensity={0.2} /></mesh>
      <mesh position={[0, -0.35, -3]}><coneGeometry args={[0.5, 1.3, 4]} /><meshStandardMaterial color="#ea580c" /></mesh>
      <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={1.2} maxPolarAngle={1.55} minAzimuthAngle={-0.5} maxAzimuthAngle={0.5} />
    </Scene>
  )
}

export const controls = {
  near: { type: 'range', label: 'Mulai', min: 0, max: 10, step: 0.5, default: 1 },
  far: { type: 'range', label: 'Ketebalan', min: 3, max: 40, step: 1, default: 13 },
  color: { type: 'color', label: 'Warna kabut', default: '#a8b5b2' },
} satisfies Controls
