import type { Controls } from '@/lib/controls'
import { type ReactNode, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Group } from 'three'

const rings = 34

function Rings({ speed, twist }: { speed: number; twist: number }) {
  const ref = useRef<Group>(null)
  useFrame((_, delta) => ref.current!.children.forEach((ring) => {
    ring.position.z += delta * speed; if (ring.position.z > 5) ring.position.z -= rings
    const d = 5 - ring.position.z; ring.rotation.z = d * twist * 0.1 + performance.now() / 4000; ring.position.x = Math.sin(d * 0.16 + performance.now() / 1500) * d * 0.045
  }))
  return <group ref={ref}>{Array.from({ length: rings }, (_, i) => <mesh key={i} position-z={5 - i}><torusGeometry args={[2, 0.035, 4, 6]} /><meshBasicMaterial color={['#f59e0b', '#ec4899', '#22d3ee', '#a78bfa'][i % 4]} toneMapped={false} /></mesh>)}</group>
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

export default function Tunnel({ speed = 6, twist = 1.5 }) {
  return (
    <Scene label="3D Tunnel" ground="#07060f" at={[0, 0, 5]} fov={70}>
      <Rings speed={speed} twist={twist} />
      <fog attach="fog" args={['#07060f', 4, 26]} />
    </Scene>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: 0, max: 25, step: 1, default: 6 },
  twist: { type: 'range', label: 'Pilinan', min: -6, max: 6, step: 0.5, default: 1.5 },
} satisfies Controls
