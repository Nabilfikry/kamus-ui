import type { Controls } from '@/lib/controls'
import { type ReactNode, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useScroll, type MotionValue } from 'motion/react'
import * as THREE from 'three'

const path = new THREE.CatmullRomCurve3([[0, 1.4, 9], [2.2, 1, 4], [-2, 1.4, 0], [1.8, 0.8, -4.5], [0, 2.4, -9]].map((p) => new THREE.Vector3(...p)))
const pillars = Array.from({ length: 26 }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (1.7 + ((i * 7) % 5) * 0.55), z: 7 - i * 0.72, h: 0.8 + ((i * 13) % 7) * 0.4, c: ['#f59e0b', '#ec4899', '#14b8a6', '#8b5cf6'][i % 4] }))

function Rig({ progress, smooth }: { progress: MotionValue<number>; smooth: number }) {
  const at = useRef(0)
  useFrame(({ camera }, delta) => { at.current += (progress.get() - at.current) * (1 - Math.exp(-delta * smooth)); path.getPointAt(Math.min(0.98, at.current), camera.position); camera.lookAt(path.getPointAt(Math.min(1, at.current + 0.09))) })
  return null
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

export default function ScrollCamera({ smooth = 5, fog = 15 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  return (
    <div ref={box} tabIndex={0} aria-label="Gulir untuk menggerakkan adegan" className="overflow-y-auto [container-type:size]">
      <div className="h-[500cqh]">
        <div className="sticky top-0 h-[100cqh]">
          <Scene label="Scroll-driven Camera" ground="#2a1533">
            <Rig progress={scrollYProgress} smooth={smooth} />
            <fog attach="fog" args={['#2a1533', 3, fog]} />
            {pillars.map(({ x, z, h, c }) => <mesh key={z} castShadow position={[x, h / 2 - 0.4, z]}><boxGeometry args={[0.7, h, 0.7]} /><meshStandardMaterial color={c} /></mesh>)}
            <mesh receiveShadow rotation-x={-Math.PI / 2} position-y={-0.4}><planeGeometry args={[40, 40]} /><meshStandardMaterial color="#3b1d47" /></mesh>
            <mesh position={[0, 2.6, -13]}><sphereGeometry args={[1.8, 40, 32]} /><meshBasicMaterial color="#fde68a" fog={false} /></mesh>
          </Scene>
        </div>
      </div>
    </div>
  )
}

export const controls = {
  smooth: { type: 'range', label: 'Kelincahan', min: 1, max: 20, step: 0.5, default: 5 },
  fog: { type: 'range', label: 'Jarak kabut', min: 6, max: 40, step: 1, default: 15 },
} satisfies Controls
