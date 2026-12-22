import type { Controls } from '@/lib/controls'
import { type ReactNode, useRef } from 'react'
import { Environment, Lightformer, Trail } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'

function Comet({ i, speed, width, length }: { i: number; speed: number; width: number; length: number }) {
  const ref = useRef<Mesh>(null), color = ['#f59e0b', '#ec4899', '#22d3ee'][i]
  useFrame(() => { const t = (performance.now() / 1000) * speed + i * 2.1; ref.current!.position.set(Math.sin(t) * 1.9, Math.sin(t * 2 + i) * 0.9, Math.cos(t) * 1.1) })
  return <Trail width={width} length={length} color={color} attenuation={(w) => w * w}><mesh ref={ref}><sphereGeometry args={[0.07, 16, 12]} /><meshBasicMaterial color={color} toneMapped={false} /></mesh></Trail>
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

export default function LightTrails({ speed = 1.6, width = 3, length = 7 }) {
  return (
    <Scene label="Light Trails" ground="#0a0a14" at={[0, 0, 5]}>
      {[0, 1, 2].map((i) => <Comet key={`${i}-${width}-${length}`} i={i} speed={speed} width={width} length={length} />)}
    </Scene>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: 0.2, max: 5, step: 0.2, default: 1.6 },
  width: { type: 'range', label: 'Lebar', min: 0.2, max: 8, step: 0.2, default: 3 },
  length: { type: 'range', label: 'Panjang', min: 1, max: 20, step: 1, default: 7 },
} satisfies Controls
