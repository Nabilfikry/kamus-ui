import type { Controls } from '@/lib/controls'
import { type ReactNode } from 'react'
import { Environment, Float, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'

const trees = Array.from({ length: 16 }, (_, i) => ({ a: i * 2.4, r: 1.1 + ((i * 7) % 6) * 0.17, s: 0.7 + ((i * 5) % 4) * 0.16 }))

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

export default function LowPolyScene({ speed = 1.2, season = '#ea580c' }) {
  return (
    <Scene label="Low-poly Scene" ground="#a5f3fc" at={[3.4, 2.2, 4]}>
      <group position-y={-0.7}>
        <mesh receiveShadow position-y={-0.3}><cylinderGeometry args={[2.3, 1.7, 0.6, 9]} /><meshStandardMaterial color="#65a30d" flatShading /></mesh><mesh position-y={-0.95}><coneGeometry args={[1.7, 0.8, 9]} /><meshStandardMaterial color="#92400e" flatShading side={2} /></mesh>
        <mesh castShadow position={[-0.1, 0.75, -0.2]}><coneGeometry args={[0.95, 1.6, 6]} /><meshStandardMaterial color="#78716c" flatShading /></mesh><mesh position={[-0.1, 1.32, -0.2]}><coneGeometry args={[0.36, 0.56, 6]} /><meshStandardMaterial color="#fafaf9" flatShading /></mesh>
        {trees.map(({ a, r, s }) => <group key={a} position={[Math.cos(a) * r * 1.1, 0, Math.sin(a) * r * 1.1]} scale={s}><mesh castShadow position-y={0.45}><coneGeometry args={[0.24, 0.7, 6]} /><meshStandardMaterial color={season} flatShading /></mesh><mesh position-y={0.08}><cylinderGeometry args={[0.05, 0.06, 0.2, 5]} /><meshStandardMaterial color="#78350f" /></mesh></group>)}
        <Float speed={3} floatIntensity={0.5} rotationIntensity={0}><group position={[1, 1.9, 0.4]}>{[[0, 0, 0.26], [0.28, -0.05, 0.2], [-0.28, -0.05, 0.2]].map(([x, y, s]) => <mesh key={x} castShadow position={[x, y, 0]}><icosahedronGeometry args={[s, 0]} /><meshStandardMaterial color="white" flatShading /></mesh>)}</group></Float>
      </group>
      <OrbitControls autoRotate autoRotateSpeed={speed} enableZoom={false} enablePan={false} />
    </Scene>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: -6, max: 6, step: 0.2, default: 1.2 },
  season: { type: 'color', label: 'Warna daun', default: '#ea580c' },
} satisfies Controls
