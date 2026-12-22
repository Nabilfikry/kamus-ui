import type { Controls } from '@/lib/controls'
import { type ReactNode, useLayoutEffect, useMemo, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Field({ side, height }: { side: number; height: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useLayoutEffect(() => { const c = new THREE.Color(); for (let i = 0; i < side * side; i++) ref.current!.setColorAt(i, c.setHSL(0.02 + ((i % side) / side) * 0.13 + (Math.floor(i / side) / side) * 0.75, 0.75, 0.52)); ref.current!.instanceColor!.needsUpdate = true }, [side])
  useFrame(() => {
    const t = performance.now() / 1000, step = 5 / side
    for (let i = 0; i < side * side; i++) { const x = (i % side) - side / 2, z = Math.floor(i / side) - side / 2, h = 0.15 + (Math.sin(Math.hypot(x, z) * step * 2.2 - t * 2) * 0.5 + 0.5) * height; dummy.position.set(x * step, h / 2, z * step); dummy.scale.set(step * 0.82, h, step * 0.82); dummy.updateMatrix(); ref.current!.setMatrixAt(i, dummy.matrix) }
    ref.current!.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh key={side} ref={ref} args={[undefined, undefined, side * side]}><boxGeometry /><meshStandardMaterial roughness={0.5} /></instancedMesh>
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

export default function Instancing({ side = 40, height = 1 }) {
  return (
    <Scene label="Instancing" at={[4, 4, 5]}>
      <Field side={side} height={height} />
    </Scene>
  )
}

export const controls = {
  side: { type: 'range', label: 'Benda per sisi', min: 8, max: 80, step: 4, default: 40 },
  height: { type: 'range', label: 'Tinggi gelombang', min: 0, max: 2.5, step: 0.1, default: 1 },
} satisfies Controls
