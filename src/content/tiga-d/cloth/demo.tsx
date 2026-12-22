import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const W = 26, H = 17, gap = 0.13

function Cloth({ wind, gravity }: { wind: number; gravity: number }) {
  const { geometry, now, old } = useMemo(() => {
    const g = new THREE.PlaneGeometry(W * gap, H * gap, W, H), p = g.attributes.position.array as Float32Array, colors: number[] = [], c = new THREE.Color()
    for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) c.set(['#f59e0b', '#be185d', '#0f766e'][Math.min(2, Math.floor((y / (H + 1)) * 3))]).toArray(colors, colors.length)
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3)); return { geometry: g, now: p, old: Float32Array.from(p) }
  }, [])
  useFrame(({ pointer, viewport }) => {
    const t = performance.now() / 1000, row = W + 1
    for (let i = 0; i < now.length; i += 3) {
      if ((i / 3) % row === 0) continue
      const gust = wind * (0.6 + 0.4 * Math.sin(t * 1.7 + now[i + 1])) * 0.0011, force = [gust * 1.5, -gravity * 0.0009, gust * Math.sin(t * 3 + now[i] * 2.4 + now[i + 1]) * 1.6]
      const dx = now[i] - (pointer.x * viewport.width) / 2, dy = now[i + 1] - (pointer.y * viewport.height) / 2; if ((pointer.x || pointer.y) && dx * dx + dy * dy < 0.12) force[2] -= 0.006
      for (let k = 0; k < 3; k++) { const v = (now[i + k] - old[i + k]) * 0.975; old[i + k] = now[i + k]; now[i + k] += v + force[k] }
    }
    const tie = (a: number, b: number) => { const i = a * 3, j = b * 3, x = now[j] - now[i], y = now[j + 1] - now[i + 1], z = now[j + 2] - now[i + 2], d = Math.sqrt(x * x + y * y + z * z) || 1, k = (d - gap) / d, fix = a % row === 0, s = fix ? 1 : 0.5; if (!fix) { now[i] += x * k * 0.5; now[i + 1] += y * k * 0.5; now[i + 2] += z * k * 0.5 } if (b % row !== 0) { now[j] -= x * k * s; now[j + 1] -= y * k * s; now[j + 2] -= z * k * s } }
    for (let n = 0; n < 5; n++) for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) { const i = y * row + x; if (x < W) tie(i, i + 1); if (y < H) tie(i, i + row) }
    geometry.attributes.position.needsUpdate = true; geometry.computeVertexNormals()
  })
  return <mesh geometry={geometry}><meshStandardMaterial vertexColors side={THREE.DoubleSide} roughness={0.75} /></mesh>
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

export default function ClothDemo({ wind = 1.6, gravity = 0.8 }) {
  return (
    <Scene label="Cloth Simulation" ground="#e0f2fe" at={[0, 0, 5]}>
      <group position-x={-0.1}><Cloth wind={wind} gravity={gravity} /><mesh position={[-1.75, -0.4, 0]}><cylinderGeometry args={[0.045, 0.045, 3.6, 20]} /><meshStandardMaterial color="#d6d3d1" metalness={0.8} roughness={0.3} /></mesh></group>
    </Scene>
  )
}

export const controls = {
  wind: { type: 'range', label: 'Angin', min: 0, max: 4, step: 0.1, default: 1.6 },
  gravity: { type: 'range', label: 'Gravitasi', min: 0, max: 4, step: 0.1, default: 0.8 },
} satisfies Controls
