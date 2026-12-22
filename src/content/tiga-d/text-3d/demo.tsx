import type { Controls } from '@/lib/controls'
import { type ReactNode, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Garis luar tiap huruf. Untuk teks bebas, pakai TextGeometry dengan file font.
const poly = (points: number[][]) => new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)))
const letters = [
  poly([[0, 0], [0.3, 0], [0.3, 0.45], [0.7, 0.45], [0.7, 0], [1, 0], [1, 1.2], [0.7, 1.2], [0.7, 0.72], [0.3, 0.72], [0.3, 1.2], [0, 1.2]]),
  poly([[0, 0], [0.3, 0], [0.38, 0.25], [0.77, 0.25], [0.85, 0], [1.15, 0], [0.74, 1.2], [0.41, 1.2]]),
  poly([[0, 0], [0.8, 0], [0.8, 0.27], [0.3, 0.27], [0.3, 1.2], [0, 1.2]]),
  new THREE.Shape().absarc(0.6, 0.6, 0.62, 0, Math.PI * 2),
]
letters[1].holes.push(poly([[0.46, 0.5], [0.69, 0.5], [0.575, 0.88]]))
letters[3].holes.push(new THREE.Path().absarc(0.6, 0.6, 0.32, 0, Math.PI * 2, true))
const at = [-2.15, -1.02, 0.22, 1.02]

function Word({ depth, bevel, color }: { depth: number; bevel: number; color: string }) {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ pointer }) => { ref.current!.rotation.y += (pointer.x * 0.7 - 0.35 - ref.current!.rotation.y) * 0.06; ref.current!.rotation.x += (-pointer.y * 0.4 + 0.15 - ref.current!.rotation.x) * 0.06 })
  return <group ref={ref}>{letters.map((shape, i) => <mesh key={i} position={[at[i], -0.6, -depth / 2]}><extrudeGeometry args={[shape, { depth, curveSegments: 32, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5 }]} /><meshPhysicalMaterial color={color} roughness={0.22} clearcoat={1} /></mesh>)}</group>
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

export default function Text3d({ depth = 0.45, bevel = 0.04, color = '#f43f5e' }) {
  return (
    <Scene label="3D Text" at={[0, 0, 7]}>
      <Word depth={depth} bevel={bevel} color={color} />
    </Scene>
  )
}

export const controls = {
  depth: { type: 'range', label: 'Ketebalan', min: 0.02, max: 1.5, step: 0.05, default: 0.45 },
  bevel: { type: 'range', label: 'Tepi bulat', min: 0, max: 0.1, step: 0.01, default: 0.04 },
  color: { type: 'color', label: 'Warna', default: '#f43f5e' },
} satisfies Controls
