import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo, useRef } from 'react'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Galaxy({ count, arms, twist }: { count: number; arms: number; twist: number }) {
  const ref = useRef<THREE.Points>(null)
  const [positions, colors] = useMemo(() => {
    const p = new Float32Array(count * 3), c = new Float32Array(count * 3), color = new THREE.Color(), inside = new THREE.Color('#fbbf24'), outside = new THREE.Color('#a855f7')
    for (let i = 0; i < count; i++) {
      const r = Math.random() ** 1.6 * 2.6, a = ((i % arms) / arms) * Math.PI * 2 + r * twist, off = () => (Math.random() ** 3) * (Math.random() < 0.5 ? 1 : -1) * 0.34 * (0.5 + r * 0.5)
      p.set([Math.cos(a) * r + off(), off() * 0.6, Math.sin(a) * r + off()], i * 3); color.copy(inside).lerp(outside, r / 2.6).toArray(c, i * 3)
    }
    return [p, c]
  }, [count, arms, twist])
  useFrame((_, delta) => { ref.current!.rotation.y += delta * 0.12 })
  return <points ref={ref} key={`${count}-${arms}-${twist}`}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /><bufferAttribute attach="attributes-color" args={[colors, 3]} /></bufferGeometry><pointsMaterial size={0.022} vertexColors transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} /></points>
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

export default function Particles3d({ count = 18000, arms = 4, twist = 1.3 }) {
  return (
    <Scene label="3D Particles" ground="#050510" at={[0, 2.4, 4.4]}>
      <Galaxy count={count} arms={arms} twist={twist} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Scene>
  )
}

export const controls = {
  count: { type: 'range', label: 'Jumlah titik', min: 1000, max: 60000, step: 1000, default: 18000 },
  arms: { type: 'range', label: 'Jumlah lengan', min: 1, max: 9, step: 1, default: 4 },
  twist: { type: 'range', label: 'Pilinan', min: -4, max: 4, step: 0.1, default: 1.3 },
} satisfies Controls
