import type { Controls } from '@/lib/controls'
import { type ReactNode, useLayoutEffect, useMemo, useRef } from 'react'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { geoEquirectangular, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Topology } from 'topojson-specification'
import world from 'world-atlas/land-110m.json'

const topology = world as unknown as Topology
const land = feature(topology, topology.objects.land)
const place = (lat: number, lon: number, r: number) => { const a = (lat * Math.PI) / 180, b = (lon * Math.PI) / 180; return new THREE.Vector3(Math.cos(a) * Math.sin(b) * r, Math.sin(a) * r, Math.cos(a) * Math.cos(b) * r) }
const readLand = () => {
  const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true })!
  c.width = 720; c.height = 360; geoPath(geoEquirectangular().fitSize([720, 360], { type: 'Sphere' }), x)(land); x.fill()
  const pixels = x.getImageData(0, 0, 720, 360).data
  return Array.from({ length: 9000 }, (_, i) => [Math.asin(1 - (i / 8999) * 2) * 57.2958, ((i * 137.508) % 360) - 180]).filter(([lat, lon]) => pixels[(Math.min(359, Math.floor((90 - lat) * 2)) * 720 + Math.floor((lon + 180) * 2)) * 4 + 3] > 128).map(([lat, lon]) => place(lat, lon, 1.5))
}
const cities = [[-6.2, 106.8], [35.7, 139.7], [51.5, -0.1], [-33.9, 151.2], [40.7, -74]]

function Earth({ size, color }: { size: number; color: string }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const dots = useMemo(readLand, [])
  useLayoutEffect(() => { const o = new THREE.Object3D(); dots.forEach((p, i) => { o.position.copy(p); o.lookAt(0, 0, 0); o.scale.setScalar(size); o.updateMatrix(); ref.current!.setMatrixAt(i, o.matrix) }); ref.current!.instanceMatrix.needsUpdate = true }, [size, dots])
  const arcs = useMemo(() => cities.slice(1).map(([lat, lon]) => { const a = place(cities[0][0], cities[0][1], 1.5), b = place(lat, lon, 1.5), mid = a.clone().add(b).normalize().multiplyScalar(1.5 + a.distanceTo(b) * 0.35); return new THREE.QuadraticBezierCurve3(a, mid, b) }), [])
  return (
    <group rotation-y={-1.9}>
      <mesh><sphereGeometry args={[1.48, 64, 48]} /><meshStandardMaterial color="#0f172a" roughness={0.7} /></mesh>
      <instancedMesh ref={ref} args={[undefined, undefined, dots.length]}><circleGeometry args={[0.016, 6]} /><meshBasicMaterial color={color} side={THREE.DoubleSide} /></instancedMesh>
      {arcs.map((curve, i) => <mesh key={i}><tubeGeometry args={[curve, 40, 0.008, 6]} /><meshBasicMaterial color={['#f59e0b', '#ec4899', '#84cc16', '#a78bfa'][i]} /></mesh>)}
      {cities.map(([lat, lon], i) => <mesh key={i} position={place(lat, lon, 1.51)}><sphereGeometry args={[0.035, 16, 12]} /><meshBasicMaterial color="white" /></mesh>)}
    </group>
  )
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

export default function Globe({ speed = 1, size = 1, color = '#2dd4bf' }) {
  return (
    <Scene label="3D Globe" ground="#05060f" at={[0, 0.8, 5]}>
      <Earth size={size} color={color} />
      <OrbitControls autoRotate autoRotateSpeed={speed} enableZoom={false} enablePan={false} />
    </Scene>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: -6, max: 6, step: 0.5, default: 1 },
  size: { type: 'range', label: 'Ukuran titik', min: 0.4, max: 2.5, step: 0.1, default: 1 },
  color: { type: 'color', label: 'Warna daratan', default: '#2dd4bf' },
} satisfies Controls
