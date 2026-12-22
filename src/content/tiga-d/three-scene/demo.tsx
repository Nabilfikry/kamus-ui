import type { Controls } from '@/lib/controls'
import { type ReactNode, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'

function Box({ speed, color }: { speed: number; color: string }) {
  const ref = useRef<Mesh>(null)
  useFrame((_, delta) => { ref.current!.rotation.x += delta * speed * 0.5; ref.current!.rotation.y += delta * speed })
  return <mesh ref={ref} castShadow rotation={[0.5, 0.6, 0]}><boxGeometry args={[1.6, 1.6, 1.6]} /><meshStandardMaterial color={color} roughness={0.35} /></mesh>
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

export default function ThreeSceneDemo({ speed = 0.7, helpers = true, color = '#f97316' }) {
  return (
    <Scene label="Three.js Scene" at={[2.6, 2, 4.2]}>
      <Box speed={speed} color={color} />
      <mesh receiveShadow rotation-x={-Math.PI / 2} position-y={-1.4}><planeGeometry args={[30, 30]} /><shadowMaterial opacity={0.45} /></mesh>
      {helpers && <><axesHelper args={[2.4]} /><gridHelper args={[10, 10, '#f59e0b', '#3f3f46']} position-y={-1.4} /></>}
    </Scene>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: 0, max: 4, step: 0.1, default: 0.7 },
  helpers: { type: 'toggle', label: 'Garis bantu', default: true },
  color: { type: 'color', label: 'Warna', default: '#f97316' },
} satisfies Controls
