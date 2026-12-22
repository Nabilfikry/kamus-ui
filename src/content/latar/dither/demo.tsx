import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const frag = `float bayer(vec2 a) { a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
void main() {
  vec2 cell = floor(gl_FragCoord.xy / pixel), p = cell * pixel / min(size.x, size.y);
  float t = time * speed * .3, v = fbm(p * 2.4 + vec2(fbm(p * 2. + t), t));
  float limit = bayer(cell * .5) * .25 + bayer(cell);
  float levels = 3., q = floor(smoothstep(.2, .85, v) * levels + limit * .8) / levels;
  gl_FragColor = vec4(mix(dark, light, clamp(q, 0., 1.)), 1);
}`

const glsl = `precision highp float;
uniform vec2 size, mouse; uniform float time;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 17.; a *= .5; } return v; }
`

/** Menjalankan satu fragment shader di seluruh bidang. Uniform dibuat otomatis dari props. */
function Shader({ frag, uniforms }: { frag: string; uniforms: Record<string, number | number[]> }) {
  const host = useRef<HTMLDivElement>(null)
  const latest = useRef(uniforms)
  useEffect(() => { latest.current = uniforms })
  useEffect(() => {
    const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl', { antialias: false })
    if (!gl) return
    canvas.style.cssText = 'display:block;width:100%;height:100%'
    host.current!.append(canvas)
    const declared = Object.entries(latest.current).map(([name, v]) => `uniform ${Array.isArray(v) ? `vec${v.length}` : 'float'} ${name};`).join('\n')
    const program = gl.createProgram()
    for (const [type, code] of [[gl.VERTEX_SHADER, 'attribute vec2 p; void main() { gl_Position = vec4(p, 0, 1); }'], [gl.FRAGMENT_SHADER, glsl + declared + frag]] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, code); gl.compileShader(shader); gl.attachShader(program, shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader))
    }
    gl.linkProgram(program); gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(program, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0)
    const at = (name: string) => gl.getUniformLocation(program, name)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, scale = Math.min(devicePixelRatio, 1.5)
    const goal = [0.5, 0.5], mouse = [0.5, 0.5]
    canvas.onpointermove = (e) => { goal[0] = e.offsetX / canvas.clientWidth; goal[1] = 1 - e.offsetY / canvas.clientHeight }
    let frame = requestAnimationFrame(function draw(now) {
      const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale)
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h) }
      mouse.forEach((v, i) => { mouse[i] = v + (goal[i] - v) * 0.08 })
      gl.uniform2f(at('size'), w, h); gl.uniform2f(at('mouse'), mouse[0], mouse[1]); gl.uniform1f(at('time'), still ? 8 : now / 1000)
      for (const [name, v] of Object.entries(latest.current)) if (Array.isArray(v)) gl[v.length === 2 ? 'uniform2fv' : 'uniform3fv'](at(name), v); else gl.uniform1f(at(name), v)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      frame = requestAnimationFrame(draw)
    })
    return () => { cancelAnimationFrame(frame); gl.getExtension('WEBGL_lose_context')?.loseContext(); canvas.remove() }
  }, [frag])
  return <div ref={host} aria-hidden />
}
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)

export default function Dither({ speed = 1, pixel = 5, dark = '#1e1b4b', light = '#a3e635' }) {
  return <Shader frag={frag} uniforms={{ speed, pixel, dark: rgb(dark), light: rgb(light) }} />
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: 0, max: 5, step: 0.1, default: 1, unit: ' x' },
  pixel: { type: 'range', label: 'Ukuran piksel', min: 1, max: 16, step: 1, default: 5, unit: ' px' },
  dark: { type: 'color', label: 'Warna gelap', default: '#1e1b4b' },
  light: { type: 'color', label: 'Warna terang', default: '#a3e635' },
} satisfies Controls
