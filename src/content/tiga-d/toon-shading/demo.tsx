import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo, useRef } from 'react'
import { Environment, Lightformer, Outlines } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Toon({ steps, outline }: { steps: number; outline: number }) {
  const ref = useRef<THREE.Group>(null)
  const map = useMemo(() => { const t = new THREE.DataTexture(Uint8Array.from({ length: steps }, (_, i) => 70 + (i / Math.max(1, steps - 1)) * 185), steps, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t }, [steps])
  useFrame(() => { ref.current!.rotation.y = Math.sin(performance.now() / 1100) * 0.7 })
  const skin = (color: string) => <><meshToonMaterial key={steps} color={color} gradientMap={map} />{outline > 0 && <Outlines thickness={outline} color="#1c1917" />}</>
  return (
    <group ref={ref} position-y={-0.4}>
      <mesh><sphereGeometry args={[1, 40, 32]} />{skin('#fb7185')}</mesh><mesh position={[0, 1.05, 0]}><coneGeometry args={[0.35, 0.7, 32]} />{skin('#84cc16')}</mesh>
      {[-0.36, 0.36].map((x) => <mesh key={x} position={[x, 0.2, 0.9]}><sphereGeometry args={[0.13, 20, 16]} />{skin('#1c1917')}</mesh>)}{[-1.05, 1.05].map((x) => <mesh key={x} position={[x, -0.2, 0]}><sphereGeometry args={[0.3, 24, 16]} />{skin('#fb7185')}</mesh>)}
    </group>
  )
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

export default function ToonShading({ steps = 3, outline = 4 }) {
  return (
    <Scene label="Toon Shading" ground="#fef3c7">
      <Toon steps={steps} outline={outline} />
    </Scene>
  )
}

export const controls = {
  steps: { type: 'range', label: 'Tingkat bayangan', min: 2, max: 8, step: 1, default: 3 },
  outline: { type: 'range', label: 'Garis tepi', min: 0, max: 12, step: 1, default: 4, unit: ' px' },
} satisfies Controls
