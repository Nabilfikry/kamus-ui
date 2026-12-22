import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo } from 'react'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Ring({ text, y, color, speed, tilt }: { text: string; y: number; color: string; speed: number; tilt: number }) {
  const map = useMemo(() => {
    const c = document.createElement('canvas'), x = c.getContext('2d')!; c.width = 2048; c.height = 160
    x.font = '900 130px sans-serif'; x.fillStyle = color; x.textBaseline = 'middle'; x.fillText(text, 0, 88, 2048)
    const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.repeat.set(2, 1); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t
  }, [text, color])
  useFrame((_, delta) => { map.offset.x += delta * speed * 0.05 })
  return <mesh position-y={y} rotation={[tilt, 0, tilt * 0.6]}><cylinderGeometry args={[1.75, 1.75, 0.42, 80, 1, true]} /><meshBasicMaterial map={map} transparent alphaTest={0.4} side={THREE.DoubleSide} toneMapped={false} /></mesh>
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

export default function Kinetic3dText({ speed = 1, tilt = 0.18 }) {
  return (
    <Scene label="3D Text Ring" at={[0, 0.5, 5]}>
      <mesh><sphereGeometry args={[1.05, 48, 32]} /><meshPhysicalMaterial color="#6d28d9" roughness={0.15} clearcoat={1} /></mesh>
      <Ring text="Malam Dansa Kota ✦ " y={0.45} color="#fbbf24" speed={speed} tilt={tilt} /><Ring text="Sabtu di Balai Kota ✦ " y={-0.35} color="#f9a8d4" speed={-speed} tilt={-tilt} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Scene>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: -5, max: 5, step: 0.2, default: 1 },
  tilt: { type: 'range', label: 'Kemiringan', min: -0.8, max: 0.8, step: 0.02, default: 0.18, unit: ' rad' },
} satisfies Controls
