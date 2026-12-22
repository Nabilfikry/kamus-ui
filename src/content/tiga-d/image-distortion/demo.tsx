import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertex = `uniform float time, wave, force; uniform vec2 at; varying vec2 vUv; varying float lift;
void main() { vUv = uv; float d = distance(uv, at); lift = sin(d * 22. - time * 6.) * exp(-d * 4.) * force * wave; gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(0, 0, lift), 1); }`
const fragment = `uniform sampler2D map; uniform float split; varying vec2 vUv; varying float lift;
void main() { vec2 o = vec2(lift * split, 0); gl_FragColor = vec4(texture2D(map, vUv + o).r, texture2D(map, vUv).g, texture2D(map, vUv - o).b, 1); gl_FragColor.rgb += lift * .5; }`

function paint() {
  const c = document.createElement('canvas'), x = c.getContext('2d')!; c.width = 640; c.height = 440
  const sky = x.createLinearGradient(0, 0, 0, 440); sky.addColorStop(0, '#7c3aed'); sky.addColorStop(0.55, '#fb7185'); sky.addColorStop(1, '#fde68a'); x.fillStyle = sky; x.fillRect(0, 0, 640, 440)
  x.fillStyle = '#fef9c3'; x.beginPath(); x.arc(440, 190, 58, 0, 7); x.fill()
  for (const [y, color] of [[300, '#9d174d'], [345, '#6b21a8'], [390, '#2e1065']] as const) { x.fillStyle = color; x.beginPath(); x.moveTo(0, 440); for (let i = 0; i <= 640; i += 8) x.lineTo(i, y + Math.sin(i * 0.012 + y) * 34 + Math.sin(i * 0.031 + y * 2) * 14); x.lineTo(640, 440); x.fill() }
  return new THREE.CanvasTexture(c)
}

function Picture({ wave, split }: { wave: number; split: number }) {
  const uniforms = useMemo(() => ({ map: { value: paint() }, time: { value: 0 }, wave: { value: 0 }, split: { value: 0 }, force: { value: 0.5 }, at: { value: new THREE.Vector2(0.4, 0.5) } }), [])
  const goal = useRef(0.35)
  useFrame((_, delta) => { uniforms.time.value += delta; uniforms.wave.value = wave; uniforms.split.value = split; uniforms.force.value += (goal.current - uniforms.force.value) * 0.06 })
  return <mesh onPointerMove={(e) => { if (e.uv) uniforms.at.value.lerp(e.uv, 0.25); goal.current = 1 }} onPointerOut={() => { goal.current = 0 }}><planeGeometry args={[3.7, 2.55, 90, 60]} /><shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} /></mesh>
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

export default function ImageDistortion({ wave = 0.35, split = 0.12 }) {
  return (
    <Scene label="Image Distortion Hover" at={[0, 0, 4.6]}>
      <Picture wave={wave} split={split} />
    </Scene>
  )
}

export const controls = {
  wave: { type: 'range', label: 'Tinggi riak', min: 0, max: 1, step: 0.05, default: 0.35 },
  split: { type: 'range', label: 'Pecahan warna', min: 0, max: 0.6, step: 0.02, default: 0.12 },
} satisfies Controls
