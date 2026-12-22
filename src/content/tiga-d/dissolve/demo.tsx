import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertex = `varying vec3 at, n; void main() { at = position; n = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1); }`
const fragment = `uniform float cut, edge, grain; uniform vec3 body, glow; varying vec3 at, n;
float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5); }
float noise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + 1.), f.x), f.y), f.z); }
void main() { float v = noise(at * grain) * .65 + noise(at * grain * 2.3) * .35; if (v < cut) discard; float light = .55 + .7 * max(0., dot(normalize(n) * (gl_FrontFacing ? 1. : -1.), normalize(vec3(.5, .8, .6)))); gl_FragColor = vec4(mix(glow, body * light, smoothstep(cut, cut + edge, v)), 1); }`

function Dissolve({ grain, edge }: { grain: number; edge: number }) {
  const ref = useRef<THREE.Mesh>(null)
  const uniforms = useMemo(() => ({ cut: { value: 0 }, edge: { value: 0.1 }, grain: { value: 3 }, body: { value: new THREE.Color('#0d9488') }, glow: { value: new THREE.Color('#fbbf24').multiplyScalar(1.6) } }), [])
  useFrame((_, delta) => { uniforms.cut.value = 0.42 - Math.cos(performance.now() / 1400) * 0.4; uniforms.edge.value = edge; uniforms.grain.value = grain; ref.current!.rotation.y += delta * 0.4 })
  return <mesh ref={ref}><icosahedronGeometry args={[1.4, 24]} /><shaderMaterial side={THREE.DoubleSide} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} /></mesh>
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

export default function DissolveDemo({ grain = 3, edge = 0.08 }) {
  return (
    <Scene label="Dissolve Effect">
      <Dissolve grain={grain} edge={edge} />
    </Scene>
  )
}

export const controls = {
  grain: { type: 'range', label: 'Kerapatan', min: 0.8, max: 10, step: 0.2, default: 3 },
  edge: { type: 'range', label: 'Lebar bara', min: 0.01, max: 0.3, step: 0.01, default: 0.08 },
} satisfies Controls
