import type { Controls } from '@/lib/controls'
import { type ReactNode, useEffect, useState } from 'react'
import { ContactShadows, Environment, Html, Lightformer, OrbitControls, RoundedBox } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'

const palette = ['#c2410c', '#0f766e', '#6d28d9', '#a16207', '#e7e5e4']

function Chair({ seat, legs, height }: { seat: string; legs: string; height: number }) {
  return (
    <group position-y={-0.5}>
      <RoundedBox castShadow args={[1.5, 0.28, 1.4]} radius={0.12} position-y={0}><meshStandardMaterial color={seat} roughness={0.8} /></RoundedBox>
      <RoundedBox castShadow args={[1.5, height, 0.26]} radius={0.12} position={[0, height / 2 + 0.1, -0.6]} rotation-x={-0.12}><meshStandardMaterial color={seat} roughness={0.8} /></RoundedBox>
      {[[-0.62, 0.55], [0.62, 0.55], [-0.62, -0.55], [0.62, -0.55]].map(([x, z]) => <mesh key={`${x}${z}`} castShadow position={[x, -0.6, z]} rotation={[z * 0.14, 0, -x * 0.14]}><cylinderGeometry args={[0.06, 0.04, 1, 20]} /><meshStandardMaterial color={legs} metalness={0.3} roughness={0.4} /></mesh>)}
    </group>
  )
}

function Swatches({ children }: { children: (color: string) => ReactNode }) {
  const [ready, setReady] = useState(false)
  useEffect(() => { const id = setTimeout(() => setReady(true), 50); return () => clearTimeout(id) }, [])
  const [color, setColor] = useState(palette[1])
  return <>{children(color)}{ready && <Html fullscreen style={{ pointerEvents: 'none' }}><div role="radiogroup" aria-label="Warna kain" style={{ position: 'absolute', bottom: 16, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 10 }}>{palette.map((c) => <button key={c} role="radio" aria-checked={c === color} aria-label={c} onClick={() => setColor(c)} style={{ width: 34, height: 34, borderRadius: 99, background: c, pointerEvents: 'auto', cursor: 'pointer', outline: c === color ? '2px solid #1c1917' : 'none', outlineOffset: 3 }} />)}</div></Html>}</>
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

export default function ProductConfigurator({ height = 1.3, legs = '#78350f' }) {
  return (
    <Scene label="3D Product Configurator" ground="#e7e5e4" at={[2.6, 1.2, 4.6]}>
      <Swatches>{(seat) => <Chair seat={seat} legs={legs} height={height} />}</Swatches>
      <ContactShadows position-y={-1.6} scale={7} blur={2.4} opacity={0.5} />
      <OrbitControls autoRotate autoRotateSpeed={1.2} enablePan={false} enableZoom={false} maxPolarAngle={1.6} />
    </Scene>
  )
}

export const controls = {
  height: { type: 'range', label: 'Tinggi sandaran', min: 0.5, max: 2, step: 0.1, default: 1.3 },
  legs: { type: 'color', label: 'Warna kaki', default: '#78350f' },
} satisfies Controls
