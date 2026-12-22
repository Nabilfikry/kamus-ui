import type { Controls } from '@/lib/controls'
import { type ReactNode, useRef } from 'react'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'

function Ball({ height }: { height: number }) {
  const ref = useRef<Mesh>(null)
  useFrame(() => { ref.current!.position.y = -0.3 + Math.abs(Math.sin(performance.now() / 700)) * height })
  return <mesh ref={ref}><sphereGeometry args={[0.6, 40, 32]} /><meshStandardMaterial color="#e11d48" roughness={0.3} /></mesh>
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

export default function ContactShadowsDemo({ blur = 2.2, opacity = 0.7, height = 1.1 }) {
  return (
    <Scene label="Contact Shadows" ground="#f5f5f4" at={[0, 1.4, 5.4]}>
      <Ball height={height} />
      <mesh position={[-1.6, -0.4, 0]} rotation-y={0.6}><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#0f766e" /></mesh><mesh position={[1.6, -0.3, 0]}><coneGeometry args={[0.6, 1.2, 40]} /><meshStandardMaterial color="#d97706" /></mesh>
      <ContactShadows position-y={-0.91} scale={8} far={2.5} blur={blur} opacity={opacity} resolution={512} />
    </Scene>
  )
}

export const controls = {
  blur: { type: 'range', label: 'Kelembutan', min: 0, max: 8, step: 0.2, default: 2.2 },
  opacity: { type: 'range', label: 'Kepekatan', min: 0, max: 1, step: 0.05, default: 0.7 },
  height: { type: 'range', label: 'Tinggi pantulan', min: 0, max: 2, step: 0.1, default: 1.1 },
} satisfies Controls
