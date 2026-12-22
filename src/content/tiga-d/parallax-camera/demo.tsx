import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const layers: [string, number, number][] = [['#fdba74', -5, 2.2], ['#f97316', -3.4, 1.5], ['#c2410c', -1.8, 0.8], ['#7c2d12', -0.4, 0.1]]

function Rig({ amount, smooth }: { amount: number; smooth: number }) {
  useFrame(({ camera, pointer }, delta) => {
    const k = 1 - Math.exp(-delta * smooth)
    camera.position.x += (pointer.x * amount - camera.position.x) * k; camera.position.y += (0.8 + pointer.y * amount * 0.5 - camera.position.y) * k
    camera.lookAt(0, 0.4, -2)
  })
  return null
}

function Hill({ color, z, height }: { color: string; z: number; height: number }) {
  const shape = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-9, -4); for (let x = -9; x <= 9; x += 0.3) s.lineTo(x, height + Math.sin(x * 0.9 + z * 3) * 0.5 + Math.sin(x * 2.1 + z) * 0.22 - 1); s.lineTo(9, -4); return s }, [height, z])
  return <mesh position-z={z}><shapeGeometry args={[shape]} /><meshBasicMaterial color={color} /></mesh>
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

export default function ParallaxCamera({ amount = 1.2, smooth = 4 }) {
  return (
    <Scene label="Camera Parallax" ground="#fed7aa" at={[0, 0.8, 5]}>
      <Rig amount={amount} smooth={smooth} />
      <mesh position={[1.4, 2.6, -7]}><circleGeometry args={[1.1, 48]} /><meshBasicMaterial color="#fffbeb" /></mesh>
      {layers.map(([color, z, height]) => <Hill key={z} color={color} z={z} height={height} />)}
    </Scene>
  )
}

export const controls = {
  amount: { type: 'range', label: 'Jarak kamera', min: 0, max: 3, step: 0.1, default: 1.2 },
  smooth: { type: 'range', label: 'Kelincahan', min: 0.5, max: 15, step: 0.5, default: 4 },
} satisfies Controls
