import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo } from 'react'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'

const hash = (x: number, z: number) => Math.abs(Math.sin(x * 127.1 + z * 311.7) * 43758.5453) % 1
const smooth = (t: number) => t * t * (3 - 2 * t)
function noise(x: number, z: number) { const i = Math.floor(x), j = Math.floor(z), u = smooth(x - i), v = smooth(z - j), a = hash(i, j) + (hash(i + 1, j) - hash(i, j)) * u, b = hash(i, j + 1) + (hash(i + 1, j + 1) - hash(i, j + 1)) * u; return a + (b - a) * v }
const stops: [number, string][] = [[0.3, '#0e7490'], [0.36, '#fde68a'], [0.52, '#65a30d'], [0.66, '#4d7c0f'], [0.78, '#78716c'], [9, '#fafaf9']]

function Land({ height, seed, detail }: { height: number; seed: number; detail: number }) {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(6, 6, detail, detail).rotateX(-Math.PI / 2).toNonIndexed(), p = g.attributes.position, colors: number[] = [], c = new THREE.Color()
    for (let i = 0; i < p.count; i++) { let v = 0, a = 0.55, f = 0.7; for (let o = 0; o < 5; o++) { v += a * noise((p.getX(i) + 20) * f + seed * 9, (p.getZ(i) + 20) * f); a *= 0.45; f *= 2.1 } p.setY(i, Math.max(0.3, v) * height) }
    for (let i = 0; i < p.count; i += 3) { const v = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3 / height; c.set(stops.find(([s]) => v <= s + 0.002)![1]); for (let k = 0; k < 3; k++) c.toArray(colors, colors.length) }
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3)); g.computeVertexNormals(); return g
  }, [height, seed, detail])
  return <mesh geometry={geometry} position-y={-1.3} castShadow receiveShadow><meshStandardMaterial vertexColors flatShading roughness={0.95} envMapIntensity={0.4} /></mesh>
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

export default function Terrain({ height = 2.2, seed = 4, detail = 70 }) {
  return (
    <Scene label="3D Terrain" ground="#bae6fd" at={[4.4, 3, 4.4]}>
      <Land height={height} seed={seed} detail={detail} />
      <OrbitControls autoRotate autoRotateSpeed={0.7} enableZoom={false} enablePan={false} maxPolarAngle={1.35} />
    </Scene>
  )
}

export const controls = {
  height: { type: 'range', label: 'Ketinggian', min: 0.5, max: 4, step: 0.1, default: 2.2 },
  seed: { type: 'range', label: 'Benih', min: 1, max: 40, step: 1, default: 4 },
  detail: { type: 'range', label: 'Kerincian', min: 10, max: 140, step: 10, default: 70 },
} satisfies Controls
