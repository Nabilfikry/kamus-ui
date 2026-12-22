import type { Controls } from '@/lib/controls'
import { type ReactNode, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Group } from 'three'

const colors = ['#f59e0b', '#ec4899', '#14b8a6', '#8b5cf6', '#84cc16', '#38bdf8']

function Shapes({ detail, wire, flat }: { detail: number; wire: boolean; flat: boolean }) {
  const ref = useRef<Group>(null)
  useFrame((_, delta) => ref.current!.children.forEach((c, i) => { c.rotation.y += delta * (0.4 + i * 0.05); c.rotation.x += delta * 0.2 }))
  const shapes = [<sphereGeometry key={0} args={[0.7, detail * 2, detail]} />, <coneGeometry key={1} args={[0.7, 1.3, detail * 2]} />, <torusGeometry key={2} args={[0.5, 0.22, detail, detail * 2]} />, <cylinderGeometry key={3} args={[0.5, 0.5, 1.2, detail * 2]} />, <torusKnotGeometry key={4} args={[0.42, 0.15, detail * 8, detail]} />, <icosahedronGeometry key={5} args={[0.75, 0]} />]
  return <group ref={ref}>{shapes.map((shape, i) => <mesh key={i} position={[(i % 3) * 1.9 - 1.9, i < 3 ? 1 : -1, 0]}>{shape}<meshStandardMaterial key={String(flat)} color={colors[i]} wireframe={wire} flatShading={flat} roughness={0.4} /></mesh>)}</group>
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

export default function Geometry({ detail = 14, wire = false, flat = false }) {
  return (
    <Scene label="3D Geometry" at={[0, 0, 6.4]}>
      <Shapes detail={detail} wire={wire} flat={flat} />
    </Scene>
  )
}

export const controls = {
  detail: { type: 'range', label: 'Jumlah segmen', min: 3, max: 32, step: 1, default: 14 },
  wire: { type: 'toggle', label: 'Rangka kawat', default: false },
  flat: { type: 'toggle', label: 'Permukaan bersudut', default: false },
} satisfies Controls
