import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo } from 'react'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'

const height = (x: number, z: number) => Math.sin(x * 1.3) * 0.35 + Math.cos(z * 1.7 + x) * 0.28 + Math.exp(-((x - 0.5) ** 2 + (z + 0.3) ** 2) * 1.4) * 1.5

function Cloud({ density, size }: { density: number; size: number }) {
  const [p, c] = useMemo(() => {
    const points: number[] = [], colors: number[] = [], color = new THREE.Color()
    for (let i = 0; i < density * 1000; i++) { const x = Math.random() * 5 - 2.5, z = Math.random() * 5 - 2.5, y = height(x, z) + (Math.random() - 0.5) * 0.05; points.push(x, y - 0.6, z); color.setHSL(0.55 - Math.min(0.5, Math.max(0, (y + 0.5) / 2.4) * 0.5), 0.8, 0.55).toArray(colors, colors.length) }
    return [new Float32Array(points), new Float32Array(colors)]
  }, [density])
  return <points key={density}><bufferGeometry><bufferAttribute attach="attributes-position" args={[p, 3]} /><bufferAttribute attach="attributes-color" args={[c, 3]} /></bufferGeometry><pointsMaterial size={size} vertexColors /></points>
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

export default function PointCloud({ density = 30, size = 0.025 }) {
  return (
    <Scene label="Point Cloud" ground="#0c0a09" at={[3, 2.6, 4]}>
      <Cloud density={density} size={size} />
      <OrbitControls autoRotate autoRotateSpeed={0.8} enableZoom={false} enablePan={false} maxPolarAngle={1.5} />
    </Scene>
  )
}

export const controls = {
  density: { type: 'range', label: 'Jumlah titik', min: 2, max: 120, step: 2, default: 30, unit: ' ribu' },
  size: { type: 'range', label: 'Ukuran titik', min: 0.005, max: 0.08, step: 0.005, default: 0.025 },
} satisfies Controls
