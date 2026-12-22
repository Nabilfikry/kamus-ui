import type { Controls } from '@/lib/controls'
import { type ReactNode, useMemo } from 'react'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertex = `uniform float time, height, choppy; varying float h; varying vec3 n, eye;
vec3 wave(vec2 p, vec2 dir, float len, float a, inout vec3 tx, inout vec3 tz) { float k = 6.2832 / len, f = k * (dot(dir, p) - time * sqrt(1.6 / k)), s = sin(f), c = cos(f), q = choppy * a; tx += vec3(-dir.x * dir.x * q * k * s, dir.x * a * k * c, -dir.x * dir.y * q * k * s); tz += vec3(-dir.x * dir.y * q * k * s, dir.y * a * k * c, -dir.y * dir.y * q * k * s); return vec3(dir.x * q * c, a * s, dir.y * q * c); }
void main() { vec3 p = position, tx = vec3(1, 0, 0), tz = vec3(0, 0, 1); vec2 g = p.xz;
  p += wave(g, normalize(vec2(1, .3)), 2.6, height, tx, tz); p += wave(g, normalize(vec2(.6, -.8)), 1.5, height * .45, tx, tz); p += wave(g, normalize(vec2(-.3, 1.)), .8, height * .2, tx, tz); p += wave(g, normalize(vec2(1., .9)), .45, height * .1, tx, tz);
  h = p.y; n = normalize(cross(tz, tx)); vec4 v = modelMatrix * vec4(p, 1); eye = cameraPosition - v.xyz; gl_Position = projectionMatrix * viewMatrix * v; }`
const fragment = `uniform vec3 deep, sky; uniform float height; varying float h; varying vec3 n, eye;
void main() { vec3 e = normalize(eye), m = normalize(n), sun = normalize(vec3(-.4, .35, -.8)); float rim = .04 + .96 * pow(1. - max(0., dot(m, e)), 4.); vec3 c = mix(deep, deep * 2.2 + .05, smoothstep(-height, height * 1.8, h)); c = mix(c, sky, rim); c += pow(max(0., dot(reflect(-e, m), sun)), 160.) * vec3(1., .85, .6) * 2.; c += smoothstep(height * 1.1, height * 1.8, h) * .25; gl_FragColor = vec4(c, 1); }`

function Sea({ height, choppy, color }: { height: number; choppy: number; color: string }) {
  const uniforms = useMemo(() => ({ time: { value: 0 }, height: { value: 0.1 }, choppy: { value: 0.8 }, deep: { value: new THREE.Color() }, sky: { value: new THREE.Color('#fdba74') } }), [])
  useFrame((_, delta) => { uniforms.time.value += delta; uniforms.height.value = height; uniforms.choppy.value = choppy; uniforms.deep.value.set(color) })
  const geometry = useMemo(() => new THREE.PlaneGeometry(16, 16, 200, 200).rotateX(-Math.PI / 2), [])
  return <mesh geometry={geometry}><shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} /></mesh>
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

export default function WaterSurface({ height = 0.12, choppy = 0.8, color = '#0f4c5c' }) {
  return (
    <Scene label="3D Water" ground="#fdba74" at={[0, 1.1, 5]}>
      <Sea height={height} choppy={choppy} color={color} />
      <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={0.9} maxPolarAngle={1.5} />
    </Scene>
  )
}

export const controls = {
  height: { type: 'range', label: 'Tinggi ombak', min: 0, max: 0.35, step: 0.01, default: 0.12 },
  choppy: { type: 'range', label: 'Keruncingan', min: 0, max: 1.4, step: 0.1, default: 0.8 },
  color: { type: 'color', label: 'Warna laut', default: '#0f4c5c' },
} satisfies Controls
