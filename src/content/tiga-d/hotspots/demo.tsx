import type { Controls } from '@/lib/controls'
import { type ReactNode, useEffect, useState } from 'react'
import { Environment, Html, Lightformer, OrbitControls, RoundedBox } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'

const spots: [string, string, [number, number, number]][] = [['Lensa', 'Bukaan lebar untuk malam hari.', [0, 0, 1.05]], ['Rana', 'Tekan setengah untuk fokus.', [0.75, 0.72, 0]], ['Pegangan', 'Kulit nabati, bisa diganti.', [-1.05, 0, 0.42]]]

function Spots({ size }: { size: number }) {
  const [ready, setReady] = useState(false)
  useEffect(() => { const id = setTimeout(() => setReady(true), 50); return () => clearTimeout(id) }, [])
  const [open, setOpen] = useState<number | null>(0)
  return ready && spots.map(([name, text, position], i) => (
    <Html key={name} position={position} center zIndexRange={[open === i ? 20 : 10, 0]}>
      <button aria-expanded={open === i} aria-label={name} onClick={() => setOpen(open === i ? null : i)} style={{ width: size, height: size, borderRadius: 99, background: '#f59e0b', border: '4px solid white', cursor: 'pointer', display: 'block' }} />
      {open === i && <div style={{ position: 'absolute', top: size + 8, left: '50%', transform: 'translateX(-50%)', width: 170, padding: 12, borderRadius: 12, background: 'white', color: '#1c1917', fontSize: 14 }}><strong>{name}</strong><br />{text}</div>}
    </Html>
  ))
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

export default function Hotspots({ size = 24, color = '#0f766e' }) {
  return (
    <Scene label="3D Hotspots" at={[1.4, 1.2, 4.6]}>
      <RoundedBox castShadow args={[2.2, 1.3, 0.8]} radius={0.16}><meshStandardMaterial color={color} roughness={0.6} /></RoundedBox>
      <mesh position-z={0.6} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.46, 0.5, 0.7, 48]} /><meshStandardMaterial color="#292524" metalness={0.6} roughness={0.3} /></mesh><mesh position-z={0.93}><sphereGeometry args={[0.36, 32, 24]} /><meshPhysicalMaterial color="#1e3a8a" roughness={0.05} clearcoat={1} /></mesh><mesh position={[0.75, 0.7, 0]}><cylinderGeometry args={[0.13, 0.13, 0.14, 32]} /><meshStandardMaterial color="#d6d3d1" metalness={1} roughness={0.2} /></mesh>
      <Spots size={size} />
      <OrbitControls enableZoom={false} enablePan={false} minAzimuthAngle={-0.9} maxAzimuthAngle={0.9} />
    </Scene>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran titik', min: 14, max: 44, step: 2, default: 24, unit: ' px' },
  color: { type: 'color', label: 'Warna kamera', default: '#0f766e' },
} satisfies Controls
