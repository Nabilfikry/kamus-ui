import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Shape({ square, twist, auto }: { square: number; twist: number; auto: boolean }) {
  const ref = useRef<THREE.Mesh>(null)
  const geometry = useMemo(() => {
    const g = new THREE.BoxGeometry(1.8, 1.8, 1.8, 28, 28, 28), p = g.attributes.position, ball: number[] = [], turned: number[] = [], v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const s = v.clone().normalize().multiplyScalar(1.25); ball.push(s.x, s.y, s.z); const w = v.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), v.y * 0.9); turned.push(w.x, w.y, w.z) }
    g.morphAttributes.position = [new THREE.Float32BufferAttribute(ball, 3), new THREE.Float32BufferAttribute(turned, 3)]; return g
  }, [])
  useFrame((_, delta) => { const t = performance.now() / 1000, m = ref.current!.morphTargetInfluences!; m[0] = auto ? Math.sin(t) * 0.5 + 0.5 : square; m[1] = auto ? Math.sin(t * 0.7 + 1) * 0.5 + 0.5 : twist; ref.current!.rotation.y += delta * 0.35 })
  return <mesh ref={ref} args={[geometry]} rotation-x={0.4} castShadow><meshPhysicalMaterial color="#84cc16" roughness={0.3} clearcoat={0.7} /></mesh>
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

export default function MorphTargets({ auto = true, ball = 0.3, twist = 0.8 }) {
  return (
    <Scene label="Morph Targets" ground="#1a2e05">
      <Shape square={ball} twist={twist} auto={auto} />
    </Scene>
  )
}

export const controls = {
  auto: { type: 'toggle', label: 'Berjalan sendiri', default: true },
  ball: { type: 'range', label: 'Menjadi bola', min: 0, max: 1, step: 0.05, default: 0.3 },
  twist: { type: 'range', label: 'Terpilin', min: 0, max: 1, step: 0.05, default: 0.8 },
} satisfies Controls
