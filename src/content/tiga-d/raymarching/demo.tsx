import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertex = `varying vec2 p; void main() { p = uv * 2. - 1.; gl_Position = vec4(position.xy, 0, 1); }`
const fragment = `precision highp float; varying vec2 p; uniform float time, blend, ratio; uniform vec3 one, two;
float smin(float a, float b) { float h = max(blend - abs(a - b), 0.) / blend; return min(a, b) - h * h * blend * .25; }
float map(vec3 q) { float d = length(q) - .62; for (int i = 0; i < 5; i++) { float k = float(i), t = time * (.6 + k * .11); d = smin(d, length(q - vec3(sin(t + k * 2.), cos(t * 1.2 + k), sin(t * .8 + k * 3.)) * .95) - .34); } return d; }
void main() { vec3 o = vec3(0, 0, 3.4), d = normalize(vec3(p * vec2(ratio, 1) * .62, -1.)); float t = 0., h = 1.; for (int i = 0; i < 56; i++) { h = map(o + d * t); if (h < .003 || t > 7.) break; t += h; }
  vec3 color = mix(vec3(.09, .06, .14), vec3(.2, .1, .22), p.y * .5 + .5); if (h < .01) { vec3 q = o + d * t; vec2 e = vec2(.004, 0); vec3 n = normalize(vec3(map(q + e.xyy) - map(q - e.xyy), map(q + e.yxy) - map(q - e.yxy), map(q + e.yyx) - map(q - e.yyx))); float light = max(0., dot(n, normalize(vec3(.6, .8, .7)))), rim = pow(1. - max(0., dot(n, -d)), 3.); color = mix(one, two, n.y * .5 + .5) * (.25 + light * .85) + pow(light, 30.) * .7 + rim * .35; } gl_FragColor = vec4(color, 1); }`

function March({ blend, one, two }: { blend: number; one: string; two: string }) {
  const uniforms = useMemo(() => ({ time: { value: 3 }, blend: { value: 0.4 }, ratio: { value: 1 }, one: { value: new THREE.Color() }, two: { value: new THREE.Color() } }), [])
  useFrame(({ size }, delta) => { uniforms.time.value += delta; uniforms.blend.value = blend; uniforms.ratio.value = size.width / size.height; uniforms.one.value.set(one); uniforms.two.value.set(two) })
  return <mesh frustumCulled={false}><planeGeometry args={[2, 2]} /><shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} /></mesh>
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

export default function Raymarching({ blend = 0.5, one = '#db2777', two = '#fbbf24' }) {
  return (
    <Scene label="Raymarching">
      <March blend={blend} one={one} two={two} />
    </Scene>
  )
}

export const controls = {
  blend: { type: 'range', label: 'Kelekatan', min: 0.02, max: 1.5, step: 0.05, default: 0.5 },
  one: { type: 'color', label: 'Warna bawah', default: '#db2777' },
  two: { type: 'color', label: 'Warna atas', default: '#fbbf24' },
} satisfies Controls
