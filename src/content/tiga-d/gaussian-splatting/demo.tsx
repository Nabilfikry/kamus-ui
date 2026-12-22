import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo } from 'react'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertex = `attribute float grow; uniform float size; varying vec3 tint; void main() { tint = color; vec4 v = modelViewMatrix * vec4(position, 1); gl_PointSize = grow * size * 420. / -v.z; gl_Position = projectionMatrix * v; }`
const fragment = `varying vec3 tint; uniform float soft; void main() { vec2 d = gl_PointCoord - .5; float a = exp(-dot(d, d) * mix(40., 12., soft)); if (a < .05) discard; gl_FragColor = vec4(tint, a * .85); }`

function Splats({ size, soft }: { size: number; soft: number }) {
  const geometry = useMemo(() => {
    const p: number[] = [], c: number[] = [], s: number[] = [], color = new THREE.Color()
    const add = (x: number, y: number, z: number, h: number, sat: number, l: number, g: number) => { p.push(x, y, z); color.setHSL(h, sat, l + (Math.random() - 0.5) * 0.12).toArray(c, c.length); s.push(g * (0.6 + Math.random() * 0.8)) }
    for (let i = 0; i < 1500; i++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 2.3; add(Math.cos(a) * r, -1.1, Math.sin(a) * r, 0.25, 0.45, 0.28, 0.32) }
    for (let i = 0; i < 260; i++) add((Math.random() - 0.5) * 0.24, -1 + Math.random() * 1.3, (Math.random() - 0.5) * 0.24, 0.07, 0.5, 0.25, 0.14)
    for (let i = 0; i < 1900; i++) { const a = Math.random() * 6.28, b = Math.acos(Math.random() * 2 - 1), r = 0.95 * Math.cbrt(Math.random()); add(Math.sin(b) * Math.cos(a) * r, 0.8 + Math.cos(b) * r * 0.75, Math.sin(b) * Math.sin(a) * r, 0.95 + Math.random() * 0.05, 0.75, 0.62 + Math.cos(b) * 0.16, 0.2) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('grow', new THREE.Float32BufferAttribute(s, 1)); return g
  }, [])
  const uniforms = useMemo(() => ({ size: { value: 1 }, soft: { value: 0.5 } }), [])
  useFrame(() => { uniforms.size.value = size; uniforms.soft.value = soft })
  return <points geometry={geometry}><shaderMaterial vertexColors transparent depthWrite={false} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} /></points>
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

export default function GaussianSplatting({ size = 1, soft = 0.5 }) {
  return (
    <Scene label="Gaussian Splatting" ground="#dbeafe" at={[0, 0.9, 5.4]}>
      <Splats size={size} soft={soft} />
      <OrbitControls autoRotate autoRotateSpeed={0.8} enableZoom={false} enablePan={false} maxPolarAngle={1.5} />
    </Scene>
  )
}

export const controls = {
  size: { type: 'range', label: 'Ukuran bercak', min: 0.1, max: 2.5, step: 0.1, default: 1 },
  soft: { type: 'range', label: 'Kelembutan', min: 0, max: 1, step: 0.05, default: 0.5 },
} satisfies Controls
