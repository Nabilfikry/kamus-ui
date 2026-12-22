import type { Controls } from '@/lib/controls'
import { type ReactNode, useEffect, useMemo, useRef } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { WebGLRenderTarget, type Mesh } from 'three'

const ramp = ' .,:;-=+*oxO#%@'

function Ascii({ size, color }: { size: number; color: string }) {
  const { gl, scene, camera, size: view } = useThree()
  const cols = Math.floor(view.width / (size * 0.6)), rows = Math.floor(view.height / size)
  const [target, pixels] = useMemo(() => [new WebGLRenderTarget(cols, rows), new Uint8Array(cols * rows * 4)] as const, [cols, rows])
  const canvas = useMemo(() => { const c = document.createElement('canvas'); c.style.cssText = 'position:absolute;inset:0;pointer-events:none'; return c }, [])
  useEffect(() => { gl.domElement.parentElement!.append(canvas); return () => canvas.remove() }, [gl, canvas])
  useEffect(() => () => target.dispose(), [target])
  useFrame(() => {
    gl.setRenderTarget(target); gl.render(scene, camera); gl.readRenderTargetPixels(target, 0, 0, cols, rows, pixels); gl.setRenderTarget(null)
    const ctx = canvas.getContext('2d')!, k = Math.min(2, devicePixelRatio)
    if (canvas.width !== view.width * k) { canvas.width = view.width * k; canvas.height = view.height * k; canvas.style.width = `${view.width}px` }
    ctx.setTransform(k, 0, 0, k, 0, 0); ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, 0, view.width, view.height)
    ctx.fillStyle = color; ctx.font = `bold ${size}px monospace`; ctx.textBaseline = 'top'
    for (let y = 0; y < rows; y++) { let line = ''; for (let x = 0; x < cols; x++) line += ramp[Math.min(14, Math.floor((pixels[((rows - 1 - y) * cols + x) * 4] / 255) * 15))]; ctx.fillText(line, 0, y * size) }
  }, 1)
  return null
}

function Donut({ speed }: { speed: number }) {
  const ref = useRef<Mesh>(null)
  useFrame((_, delta) => { ref.current!.rotation.x += delta * speed; ref.current!.rotation.y += delta * speed * 0.6 })
  return <mesh ref={ref} rotation-x={0.8}><torusGeometry args={[1, 0.48, 24, 60]} /><meshStandardMaterial color="white" roughness={0.6} envMapIntensity={0.5} /></mesh>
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

export default function Ascii3d({ speed = 0.8, size = 11, color = '#fbbf24' }) {
  return (
    <Scene label="ASCII 3D" ground="#0a0a0a" at={[0, 0, 4.4]}>
      <Donut speed={speed} />
      <Ascii size={size} color={color} />
    </Scene>
  )
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: 0, max: 4, step: 0.1, default: 0.8 },
  size: { type: 'range', label: 'Ukuran huruf', min: 6, max: 24, step: 1, default: 11, unit: ' px' },
  color: { type: 'color', label: 'Warna', default: '#fbbf24' },
} satisfies Controls
