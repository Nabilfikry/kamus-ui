import type { Controls } from '@/lib/controls'
import { type ReactNode, useLayoutEffect, useMemo, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const colors = ['#f59e0b', '#ec4899', '#14b8a6', '#8b5cf6', '#84cc16', '#f97316']

function Balls({ count, gravity, bounce }: { count: number; gravity: number; bounce: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const { balls, dummy } = useMemo(() => ({ dummy: new THREE.Object3D(), balls: Array.from({ length: count }, (_, i) => ({ r: 0.2 + ((i * 7) % 5) * 0.045, p: new THREE.Vector3(((i % 5) - 2) * 0.6, 1.5 + Math.floor(i / 10) * 0.7, ((Math.floor(i / 5) % 2) - 0.5) * 0.7), v: new THREE.Vector3() })) }), [count])
  useLayoutEffect(() => { const c = new THREE.Color(); balls.forEach((_, i) => ref.current!.setColorAt(i, c.set(colors[i % 6]))) }, [balls])
  useFrame(({ pointer, viewport }, delta) => {
    const dt = Math.min(delta, 1 / 40), w = Math.min(viewport.width / 2, 2.6), d = new THREE.Vector3()
    for (const b of balls) {
      b.v.y -= gravity * dt; b.v.multiplyScalar(0.995); b.p.addScaledVector(b.v, dt)
      if (b.p.y < b.r - 1.7) { b.p.y = b.r - 1.7; b.v.y *= -bounce; b.v.x *= 0.97; b.v.z *= 0.97 }
      for (const [axis, limit] of [['x', w], ['z', 0.8]] as const) if (Math.abs(b.p[axis]) > limit - b.r) { b.p[axis] = Math.sign(b.p[axis]) * (limit - b.r); b.v[axis] *= -bounce }
    }
    const push = (a: THREE.Vector3, ra: number, b: (typeof balls)[number]) => { d.subVectors(b.p, a); const gap = ra + b.r - d.length(); if (gap <= 0) return 0; d.normalize(); return gap }
    for (let i = 0; i < count; i++) {
      const a = balls[i], hit = push(new THREE.Vector3((pointer.x * viewport.width) / 2, (pointer.y * viewport.height) / 2, 0), 0.6, a)
      if (hit && (pointer.x || pointer.y)) { a.p.addScaledVector(d, hit); a.v.addScaledVector(d, hit * 8) }
      for (let j = i + 1; j < count; j++) { const b = balls[j], gap = push(a.p, a.r, b); if (!gap) continue; a.p.addScaledVector(d, -gap / 2); b.p.addScaledVector(d, gap / 2); const speed = d.dot(a.v) - d.dot(b.v); if (speed > 0) { a.v.addScaledVector(d, -speed * (1 + bounce) * 0.5); b.v.addScaledVector(d, speed * (1 + bounce) * 0.5) } }
      dummy.position.copy(a.p); dummy.scale.setScalar(a.r); dummy.updateMatrix(); ref.current!.setMatrixAt(i, dummy.matrix)
    }
    ref.current!.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh key={count} ref={ref} args={[undefined, undefined, count]} castShadow receiveShadow><sphereGeometry args={[1, 32, 24]} /><meshPhysicalMaterial roughness={0.25} clearcoat={0.8} /></instancedMesh>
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

export default function BallPit({ count = 70, gravity = 9, bounce = 0.5 }) {
  return (
    <Scene label="3D Physics" at={[0, 0, 5.6]} ground="#27272a">
      <Balls count={count} gravity={gravity} bounce={bounce} />
    </Scene>
  )
}

export const controls = {
  count: { type: 'range', label: 'Jumlah bola', min: 5, max: 160, step: 5, default: 70 },
  gravity: { type: 'range', label: 'Gravitasi', min: 0, max: 20, step: 0.5, default: 9 },
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.95, step: 0.05, default: 0.5 },
} satisfies Controls
