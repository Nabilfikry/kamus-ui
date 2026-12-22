import type { Controls } from '@/lib/controls'
import { type ReactNode, useEffect, useMemo, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Vector2, type Group } from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'

function Bloom({ strength, radius, threshold }: { strength: number; radius: number; threshold: number }) {
  const { gl, scene, camera, size } = useThree()
  const [composer, pass] = useMemo(() => { const c = new EffectComposer(gl), p = new UnrealBloomPass(new Vector2(256, 256), 1, 0.5, 0.1); c.addPass(new RenderPass(scene, camera)); c.addPass(p); c.addPass(new OutputPass()); return [c, p] as const }, [gl, scene, camera])
  useEffect(() => () => composer.dispose(), [composer])
  useEffect(() => composer.setSize(size.width, size.height), [composer, size])
  useFrame(() => { pass.strength = strength; pass.radius = radius; pass.threshold = threshold; composer.render() }, 1)
  return null
}

function Rings() {
  const ref = useRef<Group>(null)
  useFrame((_, delta) => ref.current!.children.forEach((r, i) => { r.rotation.x += delta * (0.3 + i * 0.14); r.rotation.y += delta * (0.5 - i * 0.1) }))
  return <group ref={ref}>{['#f59e0b', '#ec4899', '#22d3ee', '#a3e635'].map((c, i) => <mesh key={c} rotation={[i, i * 0.6, 0]}><torusGeometry args={[0.55 + i * 0.3, 0.035, 12, 80]} /><meshBasicMaterial color={c} /></mesh>)}</group>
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

export default function BloomDemo({ strength = 1.1, radius = 0.6, threshold = 0.1 }) {
  return (
    <Scene label="Bloom" at={[0, 0, 4.6]}>
      <color attach="background" args={['#07060d']} />
      <Rings />
      <Bloom strength={strength} radius={radius} threshold={threshold} />
    </Scene>
  )
}

export const controls = {
  strength: { type: 'range', label: 'Kekuatan', min: 0, max: 3, step: 0.1, default: 1.1 },
  radius: { type: 'range', label: 'Sebaran', min: 0, max: 1, step: 0.05, default: 0.6 },
  threshold: { type: 'range', label: 'Ambang terang', min: 0, max: 1, step: 0.05, default: 0.1 },
} satisfies Controls
