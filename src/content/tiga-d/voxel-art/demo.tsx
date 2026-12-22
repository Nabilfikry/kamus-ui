import type { Controls } from '@/lib/controls'
import { type ReactNode, useLayoutEffect, useMemo, useRef } from 'react'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'

const n = 13

function Island({ gap, seed }: { gap: number; seed: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const cubes = useMemo(() => {
    const list: [number, number, number, string][] = [], half = (n - 1) / 2
    const top = (x: number, z: number) => Math.round(1.6 + Math.sin(x * 0.6 + seed) + Math.cos(z * 0.5 + seed * 2) * 1.2)
    for (let x = 0; x < n; x++) for (let z = 0; z < n; z++) { const d = Math.hypot(x - half, z - half); if (d > half + 0.3) continue; const h = Math.max(0, top(x, z)); for (let y = -Math.round((half - d) * 0.7); y <= h; y++) list.push([x, y, z, y === h ? (h === 0 ? '#38bdf8' : '#84cc16') : y > h - 2 ? '#92400e' : '#78716c']) }
    for (const [x, z] of [[4, 4], [9, 6], [5, 9]]) { const h = Math.max(0, top(x, z)); for (let y = 1; y < 4; y++) list.push([x, h + y, z, '#78350f']); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = 0; c < 2; c++) list.push([x + a, h + 4 + c, z + b, '#f472b6']); list.push([x, h + 6, z, '#f9a8d4']) }
    return list
  }, [seed])
  useLayoutEffect(() => { const o = new THREE.Object3D(), c = new THREE.Color(), s = 0.24; cubes.forEach(([x, y, z, color], i) => { o.position.set((x - 6) * s, (y - 2) * s, (z - 6) * s); o.scale.setScalar(s * (1 - gap)); o.updateMatrix(); ref.current!.setMatrixAt(i, o.matrix); ref.current!.setColorAt(i, c.set(color).multiplyScalar(0.88 + ((i * 37) % 20) / 80)) }); ref.current!.instanceMatrix.needsUpdate = true; ref.current!.instanceColor!.needsUpdate = true }, [cubes, gap])
  return <instancedMesh key={cubes.length} ref={ref} args={[undefined, undefined, cubes.length]} castShadow receiveShadow><boxGeometry /><meshStandardMaterial roughness={0.9} /></instancedMesh>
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

export default function VoxelArt({ gap = 0.04, seed = 3 }) {
  return (
    <Scene label="Voxel Art" ground="#fde68a" at={[3.4, 2.8, 4.2]}>
      <Island gap={gap} seed={seed} />
      <OrbitControls autoRotate enableZoom={false} enablePan={false} />
    </Scene>
  )
}

export const controls = {
  gap: { type: 'range', label: 'Celah', min: 0, max: 0.5, step: 0.02, default: 0.04 },
  seed: { type: 'range', label: 'Benih', min: 1, max: 30, step: 1, default: 3 },
} satisfies Controls
