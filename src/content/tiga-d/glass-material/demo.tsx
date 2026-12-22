import type { Controls } from '@/lib/controls'
import { type ReactNode, useRef } from 'react'
import { Environment, Lightformer, MeshTransmissionMaterial, OrbitControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'

function Glass({ thickness, roughness, dispersion }: { thickness: number; roughness: number; dispersion: number }) {
  const ref = useRef<Mesh>(null)
  useFrame((_, delta) => { ref.current!.rotation.x += delta * 0.25; ref.current!.rotation.y += delta * 0.4 })
  return <mesh ref={ref} position-z={0.6}><torusGeometry args={[0.85, 0.36, 32, 72]} /><MeshTransmissionMaterial samples={6} resolution={384} thickness={thickness} roughness={roughness} chromaticAberration={dispersion} ior={1.35} backside={false} /></mesh>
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

export default function GlassMaterial({ thickness = 0.8, roughness = 0.05, dispersion = 0.4 }) {
  return (
    <Scene label="Glass Material" at={[0, 0, 5]} ground="#fafaf9">
      <Glass thickness={thickness} roughness={roughness} dispersion={dispersion} />
      {['#f59e0b', '#ec4899', '#14b8a6', '#8b5cf6', '#f97316'].map((c, i) => <mesh key={c} position={[(i - 2) * 0.75, 0, -1.2]}><boxGeometry args={[0.5, 3.4, 0.2]} /><meshBasicMaterial color={c} /></mesh>)}
      <OrbitControls enableZoom={false} enablePan={false} />
    </Scene>
  )
}

export const controls = {
  thickness: { type: 'range', label: 'Ketebalan', min: 0, max: 3, step: 0.1, default: 0.8 },
  roughness: { type: 'range', label: 'Buram', min: 0, max: 1, step: 0.05, default: 0.05 },
  dispersion: { type: 'range', label: 'Pecahan warna', min: 0, max: 2, step: 0.1, default: 0.4 },
} satisfies Controls
