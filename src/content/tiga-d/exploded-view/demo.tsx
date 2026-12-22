import type { Controls } from '@/lib/controls'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { Environment, Html, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useScroll, type MotionValue } from 'motion/react'
import type { Group } from 'three'

const parts: [string, number, number, string][] = [['Tutup', 1.05, 0.12, '#f59e0b'], ['Papan', 0.95, 0.08, '#15803d'], ['Baterai', 0.8, 0.26, '#dc2626'], ['Kumparan', 0.7, 0.18, '#b45309'], ['Dudukan', 1.05, 0.2, '#57534e']]

function Parts({ progress, spread }: { progress: MotionValue<number>; spread: number }) {
  const [ready, setReady] = useState(false)
  useEffect(() => { const id = setTimeout(() => setReady(true), 50); return () => clearTimeout(id) }, [])
  const ref = useRef<Group>(null)
  useFrame((_, delta) => {
    const open = Math.sin(Math.min(1, progress.get() * 1.1) * Math.PI * 0.5) * spread
    ref.current!.children.forEach((part, i) => { part.children[0].rotation.y += delta * 0.25; part.position.y += ((2 - i) * (0.3 + open) - part.position.y) * Math.min(1, delta * 8) })
  })
  return <group ref={ref} rotation-x={0.2}>{parts.map(([name, r, h, color], i) => <group key={name}><group><mesh castShadow><cylinderGeometry args={[r, r, h, 64]} /><meshStandardMaterial color={color} metalness={i === 3 ? 0.9 : 0.25} roughness={0.4} /></mesh>{i === 1 && [0, 1, 2, 3, 4].map((k) => <mesh key={k} position={[Math.cos(k * 1.3) * 0.55, 0.09, Math.sin(k * 1.3) * 0.55]}><boxGeometry args={[0.24, 0.12, 0.2]} /><meshStandardMaterial color="#1c1917" /></mesh>)}</group>{ready && <Html position={[1.5, 0, 0]} center style={{ color: '#1c1917', fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap' }}>{name}</Html>}</group>)}</group>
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

export default function ExplodedView({ spread = 0.62 }) {
  const box = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ container: box })
  return (
    <div ref={box} tabIndex={0} aria-label="Gulir untuk menggerakkan adegan" className="overflow-y-auto [container-type:size]">
      <div className="h-[300cqh]">
        <div className="sticky top-0 h-[100cqh]">
          <Scene label="Exploded View" ground="#e7e5e4" at={[0, 1.6, 5.6]}>
            <Parts progress={scrollYProgress} spread={spread} />
          </Scene>
        </div>
      </div>
    </div>
  )
}

export const controls = {
  spread: { type: 'range', label: 'Jarak bagian', min: 0, max: 1, step: 0.02, default: 0.62 },
} satisfies Controls
