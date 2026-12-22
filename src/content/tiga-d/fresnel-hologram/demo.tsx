import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertex = `varying vec3 n, eye, world; void main() { vec4 v = modelViewMatrix * vec4(position, 1); world = (modelMatrix * vec4(position, 1)).xyz; n = normalMatrix * normal; eye = -v.xyz; gl_Position = projectionMatrix * v; }`
const fragment = `uniform float time, power, lines; uniform vec3 tint; varying vec3 n, eye, world;
void main() { float rim = pow(1. - abs(dot(normalize(n), normalize(eye))), power), scan = .55 + .45 * sin(world.y * lines - time * 5.), sweep = smoothstep(.97, 1., sin(world.y * 1.3 - time * 1.4)); gl_FragColor = vec4(tint * (1. + rim), (rim * .95 + .1) * scan + sweep * .5); }`

function Hologram({ power, lines, color }: { power: number; lines: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null)
  const uniforms = useMemo(() => ({ time: { value: 0 }, power: { value: 2 }, lines: { value: 60 }, tint: { value: new THREE.Color() } }), [])
  useFrame((_, delta) => { uniforms.time.value += delta; uniforms.power.value = power; uniforms.lines.value = lines; uniforms.tint.value.set(color); ref.current!.rotation.y += delta * 0.5 })
  return <mesh ref={ref}><torusKnotGeometry args={[0.85, 0.3, 160, 28]} /><shaderMaterial transparent depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} /></mesh>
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

export default function FresnelHologram({ power = 1.8, lines = 60, color = '#22d3ee' }) {
  return (
    <Scene label="Hologram Shader" ground="#050b14">
      <Hologram power={power} lines={lines} color={color} />
    </Scene>
  )
}

export const controls = {
  power: { type: 'range', label: 'Ketajaman tepi', min: 0.3, max: 6, step: 0.1, default: 1.8 },
  lines: { type: 'range', label: 'Garis pindai', min: 0, max: 160, step: 5, default: 60 },
  color: { type: 'color', label: 'Warna', default: '#22d3ee' },
} satisfies Controls
