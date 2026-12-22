import type { Controls } from '@/lib/controls'
import { type ReactNode, useRef } from 'react'
import { Environment, Lightformer, MeshPortalMaterial } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'

const worlds = [['#fef3c7', '#d97706'], ['#cffafe', '#0e7490'], ['#fce7f3', '#be185d']]

function Spin({ i, color }: { i: number; color: string }) {
  const ref = useRef<Mesh>(null)
  useFrame((_, delta) => { ref.current!.rotation.y += delta * 0.7; ref.current!.rotation.x += delta * 0.3 })
  return <mesh ref={ref} position-z={-1.1}>{[<torusGeometry key={0} args={[0.42, 0.18, 20, 48]} />, <icosahedronGeometry key={1} args={[0.6, 0]} />, <torusKnotGeometry key={2} args={[0.34, 0.12, 100, 16]} />][i]}<meshStandardMaterial color={color} roughness={0.3} flatShading={i === 1} /></mesh>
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

export default function Portal({ angle = 0.45, blur = 0 }) {
  return (
    <Scene label="3D Portal" at={[0, 0, 5]}>
      {worlds.map(([back, color], i) => (
        <mesh key={back} position={[(i - 1) * 1.45, 0, i === 1 ? 0 : 0.25]} rotation-y={(1 - i) * angle}>
          <planeGeometry args={[1.25, 2.1]} />
          <MeshPortalMaterial resolution={256} blur={blur}><color attach="background" args={[back]} /><ambientLight intensity={1} /><directionalLight position={[2, 3, 2]} intensity={2} /><Spin i={i} color={color} />{Array.from({ length: 14 }, (_, k) => <mesh key={k} position={[Math.sin(k * 5) * 2, Math.cos(k * 3) * 1.6, -2.5 - (k % 4) * 0.6]}><sphereGeometry args={[0.13, 16, 12]} /><meshBasicMaterial color={color} /></mesh>)}</MeshPortalMaterial>
        </mesh>
      ))}
    </Scene>
  )
}

export const controls = {
  angle: { type: 'range', label: 'Sudut', min: 0, max: 1, step: 0.05, default: 0.45, unit: ' rad' },
  blur: { type: 'range', label: 'Tepi lembut', min: 0, max: 1, step: 0.05, default: 0 },
} satisfies Controls
