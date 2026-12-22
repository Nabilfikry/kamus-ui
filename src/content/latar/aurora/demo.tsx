import type { Controls } from '@/lib/controls'
import { useEffect, useRef } from 'react'

const frag = `void main() {
  vec2 uv = gl_FragCoord.xy / size; vec2 p = (gl_FragCoord.xy - .5 * size) / min(size.x, size.y);
  float t = time * speed, glow = 0.;
  for (int i = 0; i < 3; i++) {
    float k = float(i), wave = fbm(vec2(uv.x * 2.2 + k * 3., t * .25 + k)) * height + .12 + k * .06;
    float d = uv.y - wave;
    glow += smoothstep(-.02, .06, d) * exp(-max(d, 0.) * 5.5) * (.5 + .5 * fbm(vec2(uv.x * 14., t * .4 + k)));
  }
  vec3 color = mix(mix(a, b, smoothstep(.1, .55, uv.x + .2 * sin(t * .3))), c, smoothstep(.5, 1., uv.x));
  gl_FragColor = vec4(vec3(.012, .02, .05) + color * glow * .95, 1);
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

export default function Aurora({ speed = 1, height = 0.75, color1 = '#22c55e', color2 = '#06b6d4', color3 = '#a855f7' }) {
  return <Shader frag={frag} uniforms={{ speed, height, a: rgb(color1), b: rgb(color2), c: rgb(color3) }} />
}

export const controls = {
  speed: { type: 'range', label: 'Kecepatan', min: 0, max: 4, step: 0.1, default: 1, unit: ' x' },
  height: { type: 'range', label: 'Tinggi', min: 0.2, max: 1.3, step: 0.05, default: 0.75 },
  color1: { type: 'color', label: 'Warna kiri', default: '#22c55e' },
  color2: { type: 'color', label: 'Warna tengah', default: '#06b6d4' },
  color3: { type: 'color', label: 'Warna kanan', default: '#a855f7' },
} satisfies Controls
