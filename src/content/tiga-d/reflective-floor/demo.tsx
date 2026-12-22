import type { Controls } from '@/lib/controls'
import { type ReactNode, useRef } from 'react'
import { Environment, Lightformer, MeshReflectorMaterial } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Group } from 'three'

const bars = Array.from({ length: 9 }, (_, i) => ({ x: (i - 4) * 0.62, color: ['#f59e0b', '#ec4899', '#22d3ee'][i % 3], i }))

function Bars() {
  const ref = useRef<Group>(null)
  useFrame(() => ref.current!.children.forEach((bar, i) => { bar.scale.y = 0.7 + Math.sin(performance.now() / 600 + i * 0.8) * 0.45 }))
  return <group ref={ref} position-y={-0.8}>{bars.map(({ x, color, i }) => <mesh key={i} position-x={x}><boxGeometry args={[0.28, 2.6, 0.28]} /><meshBasicMaterial color={color} toneMapped={false} /></mesh>)}</group>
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

export default function ReflectiveFloor({ blur = 4, strength = 1.2 }) {
  return (
    <Scene label="Reflective Floor" ground="#0b0b10" at={[0, 0.7, 5.2]}>
      <Bars />
      <mesh rotation-x={-Math.PI / 2} position-y={-0.8}><planeGeometry args={[30, 30]} /><MeshReflectorMaterial resolution={512} blur={[blur * 60, blur * 30]} mixBlur={1} mixStrength={strength * 12} roughness={0.9} depthScale={0.6} minDepthThreshold={0.4} color="#1c1c24" metalness={0.4} mirror={0.6} /></mesh>
      <fog attach="fog" args={['#0b0b10', 5, 14]} />
    </Scene>
  )
}

export const controls = {
  blur: { type: 'range', label: 'Kabur', min: 0, max: 12, step: 0.5, default: 4 },
  strength: { type: 'range', label: 'Kekuatan', min: 0, max: 4, step: 0.1, default: 1.2 },
} satisfies Controls
