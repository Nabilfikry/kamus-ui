import type { Controls } from '@/lib/controls'
import { type ReactNode, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const count = 9000
const make = (fn: (i: number, u: number, v: number) => number[]) => Float32Array.from(Array.from({ length: count }, (_, i) => fn(i, Math.random(), Math.random())).flat())
const shapes = [
  make((i) => { const y = 1 - (i / count) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r * 1.35, y * 1.35, Math.sin(a) * r * 1.35] }),
  make((_, u, v) => { const a = u * 6.2832, b = v * 6.2832; return [(1.15 + 0.42 * Math.cos(b)) * Math.cos(a), (1.15 + 0.42 * Math.cos(b)) * Math.sin(a), 0.42 * Math.sin(b)] }),
  make((i, u, v) => { const s = [u * 2.1 - 1.05, v * 2.1 - 1.05], f = i % 6, k = f % 2 ? 1.05 : -1.05; return f < 2 ? [k, s[0], s[1]] : f < 4 ? [s[0], k, s[1]] : [s[0], s[1], k] }),
]
const vertex = `attribute vec3 goal; uniform float mixer, scatter, dot; varying float tone;
void main() { float id = fract(sin(dot + position.x * 91.7 + goal.y * 47.3) * 4375.5), m = smoothstep(id * .4, .6 + id * .4, mixer); vec3 p = mix(position, goal, m); p += normalize(p + .001) * sin(m * 3.1416) * scatter * (.3 + id); tone = p.y * .35 + .5; vec4 v = modelViewMatrix * vec4(p, 1); gl_PointSize = dot * 14. / -v.z; gl_Position = projectionMatrix * v; }`
const fragment = `varying float tone; void main() { if (length(gl_PointCoord - .5) > .5) discard; gl_FragColor = vec4(mix(vec3(.96, .25, .42), vec3(1., .75, .2), tone), 1); }`

function Morph({ scatter, dot }: { scatter: number; dot: number }) {
  const [step, setStep] = useState(0)
  const group = useRef<THREE.Points>(null)
  const uniforms = useMemo(() => ({ mixer: { value: 0 }, scatter: { value: 0 }, dot: { value: 1 } }), [])
  useEffect(() => { const id = setInterval(() => setStep((s) => s + 1), 3200); return () => clearInterval(id) }, [])
  useLayoutEffect(() => { uniforms.mixer.value = 0 }, [step, uniforms])
  useFrame((_, delta) => { uniforms.mixer.value = Math.min(1, uniforms.mixer.value + delta / 1.6); uniforms.scatter.value = scatter; uniforms.dot.value = dot; group.current!.rotation.y += delta * 0.3 })
  return <points ref={group} onClick={() => setStep(step + 1)}><bufferGeometry key={step}><bufferAttribute attach="attributes-position" args={[shapes[step % 3], 3]} /><bufferAttribute attach="attributes-goal" args={[shapes[(step + 1) % 3], 3]} /></bufferGeometry><shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} /></points>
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

export default function ParticleMorph({ scatter = 0.6, dot = 1 }) {
  return (
    <Scene label="Particle Morph" ground="#1c0a14">
      <Morph scatter={scatter} dot={dot} />
    </Scene>
  )
}

export const controls = {
  scatter: { type: 'range', label: 'Sebaran', min: 0, max: 2.5, step: 0.1, default: 0.6 },
  dot: { type: 'range', label: 'Ukuran titik', min: 0.4, max: 3, step: 0.1, default: 1 },
} satisfies Controls
