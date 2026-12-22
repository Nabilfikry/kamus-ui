import type { Controls } from '@/lib/controls'
import { type ReactNode } from 'react'
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei'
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

export default function OrbitControlsDemo({ auto = true, damping = 0.05 }) {
  return (
    <Scene label="Orbit Controls" ground="#292524" at={[2.4, 1.8, 4]}>
      <group position-y={-0.6}>
        <mesh castShadow position-y={0.5}><cylinderGeometry args={[0.75, 0.55, 1.1, 48, 1, true]} /><meshStandardMaterial color="#c2410c" side={2} roughness={0.5} /></mesh><mesh position-y={0.02} rotation-x={-Math.PI / 2}><circleGeometry args={[0.56, 48]} /><meshStandardMaterial color="#9a3412" /></mesh><mesh position-y={0.95} rotation-x={-Math.PI / 2}><circleGeometry args={[0.71, 48]} /><meshStandardMaterial color="#292524" /></mesh>
        {Array.from({ length: 9 }, (_, i) => <mesh key={i} castShadow position={[Math.sin(i * 2.4) * 0.3, 1.45, Math.cos(i * 2.4) * 0.3]} rotation={[Math.cos(i * 2.4) * 0.6, 0, -Math.sin(i * 2.4) * 0.6]}><coneGeometry args={[0.12, 1.3, 5]} /><meshStandardMaterial color={i % 2 ? '#65a30d' : '#15803d'} flatShading /></mesh>)}
      </group>
      <ContactShadows position-y={-0.66} scale={6} blur={2.4} opacity={0.6} />
      <OrbitControls autoRotate={auto} enableDamping={damping > 0} dampingFactor={Math.max(0.01, damping)} minDistance={2.5} maxDistance={8} minPolarAngle={0.4} maxPolarAngle={Math.PI / 2} />
    </Scene>
  )
}

export const controls = {
  auto: { type: 'toggle', label: 'Berputar sendiri', default: true },
  damping: { type: 'range', label: 'Peredam', min: 0, max: 0.3, step: 0.01, default: 0.05 },
} satisfies Controls
