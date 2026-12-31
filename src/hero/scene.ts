import {
  CanvasTexture, Group, Mesh, NearestFilter, NoBlending, OrthographicCamera, PerspectiveCamera, PlaneGeometry, Plane, Raycaster, Scene, ShaderMaterial,
  Vector2, Vector3, WebGLRenderer, WebGLRenderTarget, type Intersection,
} from 'three'
import { advance, createBody, type Ball, type Body, type World } from './physics'
import { pieces, type Piece, type Tint } from './shapes'

/** next/font memberi nama font sendiri, jadi dibaca dari variabel CSS. */
export const monoFont = () => getComputedStyle(document.body).getPropertyValue('--font-geist-mono') || 'monospace'

const RAMP = ' .·:-=+*oaZ#8%@'
export type Theme = 'dark' | 'light'
const palettes: Record<Theme, Record<Tint, string> & { ground: string }> = {
  dark: { ground: '#050608', blue: '#2f6bff', sky: '#5cc3ff', ink: '#e9edf5', orange: '#ff8a3d', teal: '#23c4a8', pink: '#ff5c9a' },
  light: { ground: '#ffffff', blue: '#2563eb', sky: '#0b8fd6', ink: '#3a4354', orange: '#e0620d', teal: '#0c8f7c', pink: '#d42a72' },
}
const rgb = (hex: string) => new Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255))

const surface = {
  vertexShader: `varying vec3 vN, vV, at; uniform vec3 middle;
void main() { at = (modelMatrix * vec4(position, 1.)).xyz - middle; vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }`,
  // Cahaya studio dihitung langsung: satu lampu utama, dua softbox, dan kilau tepi.
  fragmentShader: `varying vec3 vN, vV, at; uniform vec3 tint; uniform float reveal, time;
void main() {
  vec3 n = normalize(vN), v = normalize(vV), r = reflect(-v, n);
  vec3 lamp = vec3(-3.5, 5.5, 5.) + vec3(sin(time * .4) * 3., cos(time * .3) * 1.5, 0.) - at;
  float key = max(dot(n, normalize(lamp)), 0.) * (.45 + 32. / (24. + dot(lamp, lamp)));
  float fill = .5 + .5 * n.y, rim = pow(1. - max(dot(n, v), 0.), 3.);
  float top = smoothstep(.5, .8, r.y) * smoothstep(.95, .2, abs(r.x));
  float side = smoothstep(.62, .82, r.x) * smoothstep(.8, .1, abs(r.y));
  vec3 c = tint * (.1 + .16 * fill + .82 * key) + vec3(.34) * top + mix(vec3(.55, .75, 1.), tint, .4) * (.24 * side + .32 * rim);
  gl_FragColor = vec4(min(c, 1.), .5 + .5 * reveal);
}`,
}

const ascii = {
  vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
  // Alfa menyimpan dua hal: ada benda atau tidak, dan seberapa jauh benda itu berubah dari huruf menjadi padat.
  fragmentShader: `varying vec2 vUv; uniform sampler2D view, glyphs; uniform vec2 size, cell; uniform float count, light;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec2 px = vUv * size, id = floor(px / cell), mid = (id + .5) * cell;
  vec4 sum = vec4(0.); float seen = 0., reveal = 0.;
  for (int i = 0; i < 5; i++) {
    vec2 o = i == 0 ? vec2(0.) : vec2(i < 3 ? -.28 : .28, mod(float(i), 2.) < .5 ? -.28 : .28);
    vec4 s = texture2D(view, (mid + o * cell) / size);
    float hit = step(.25, s.a); sum += vec4(s.rgb, 1.) * hit; seen += hit; reveal = max(reveal, s.a * 2. - 1.);
  }
  vec3 c = sum.rgb / max(sum.a, 1.);
  float lum = dot(c, vec3(.299, .587, .114)), cover = seen / 5.;
  float ink = mix(pow(lum, .85) * 1.12, 1.02 - lum * .8, light) * mix(.45, 1., cover) + (hash(id) - .5) * .07;
  float index = seen < 1. ? 0. : clamp(floor(ink * count), 1., count - 1.);
  vec2 local = fract(px / cell);
  float mask = texture2D(glyphs, vec2((index + local.x) / count, local.y)).r;
  vec3 tone = mix(c / max(max(c.r, max(c.g, c.b)), .001) * (.4 + .6 * lum + .15), mix(c, c / max(max(c.r, max(c.g, c.b)), .001) * .8, .55), light);
  vec4 raw = texture2D(view, vUv);
  // Tembus pandang di luar benda, supaya latar bintik terlihat.
  gl_FragColor = reveal > hash(id + 9.) * .98 + .01 ? vec4(raw.rgb, 1.) * step(.01, raw.a) : vec4(tone * mask, mask);
}`,
}

function glyphAtlas(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width * RAMP.length
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#fff'
  ctx.font = `600 ${Math.round(height * 0.98)}px ${monoFont()}, monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ;[...RAMP].forEach((char, i) => ctx.fillText(char, (i + 0.5) * width, height * 0.53))
  const texture = new CanvasTexture(canvas)
  texture.minFilter = texture.magFilter = NearestFilter
  texture.generateMipmaps = false
  return texture
}

export interface StageEvents {
  /** Benda yang ditunjuk, beserta posisi labelnya dalam piksel. */
  onPoint(slug: string | null): void
  onMove(x: number, y: number): void
  onOpen(slug: string): void
  onGrab(): void
  onThrow(): void
}

interface Item {
  slug: string
  piece: Piece
  body: Body
  group: Group
  reveal: { value: number }
}

export function createStage(canvas: HTMLCanvasElement, theme: Theme, still: boolean, events: StageEvents) {
  const host = canvas.parentElement!
  const renderer = new WebGLRenderer({ canvas, alpha: true, powerPreference: 'high-performance' })
  // Sebagian GPU HP gagal mengompilasi shader tanpa melempar error; ditangkap di sini supaya gambar cadangan tampil.
  let broken = false
  renderer.debug.onShaderError = () => (broken = true)
  const scene = new Scene()
  const camera = new PerspectiveCamera(28, 1, 1, 60)
  const target = new WebGLRenderTarget(1, 1, { samples: matchMedia('(pointer: coarse)').matches ? 0 : 4 })
  const tints = Object.fromEntries((['blue', 'sky', 'ink', 'orange', 'teal', 'pink'] as const).map((t) => [t, { value: new Vector3() }])) as Record<Tint, { value: Vector3 }>
  const world: World = {
    bodies: [], center: new Vector3(), time: 0, grab: null,
    pointer: { active: false, position: new Vector3(), velocity: new Vector3(), radius: 0.55 },
  }

  const time = { value: 0 }
  const items: Item[] = pieces().map((piece, i) => {
    const { scale } = piece
    const body = createBody(piece.balls.map((b) => b.map((v) => v * scale) as Ball), new Vector3(), new Vector3())
    body.spin.set(Math.sin(i * 3.1) * 2, Math.cos(i * 1.9) * 2, Math.sin(i) * 1.5)
    const reveal = { value: 0 }
    const group = new Group()
    for (const { geometry, tint } of piece.parts) {
      geometry.scale(scale, scale, scale)
      if (piece.slug === 'kbd') geometry.computeVertexNormals()
      group.add(new Mesh(geometry, new ShaderMaterial({ ...surface, uniforms: { tint: tints[tint], reveal, time, middle: { value: world.center } } })))
    }
    scene.add(group)
    return { slug: piece.slug, piece, body, group, reveal }
  })

  /** Benda yang tampil pada lebar layar sekarang. */
  let visible: Item[] = []
  let wide: boolean | null = null
  function arrange(next: boolean) {
    if (next === wide) return
    const first = wide === null
    wide = next
    visible = items.filter(({ piece }) => wide || piece.narrow)
    world.bodies = visible.map((item) => item.body)
    for (const item of items) {
      item.group.visible = visible.includes(item)
      const [x, y] = (wide ? undefined : item.piece.narrow) ?? item.piece.home
      item.body.home.set(x, y, 0)
      // Datang dari luar layar, lalu saling bersenggolan sampai menempati tempatnya.
      if (first) item.body.position.set(x, y, 0).multiplyScalar(still ? 1 : 2.4).setZ(still ? 0 : -6 - items.indexOf(item))
    }
  }

  const screen = new ShaderMaterial({
    ...ascii,
    depthTest: false,
    transparent: true,
    premultipliedAlpha: true,
    blending: NoBlending,
    uniforms: {
      view: { value: target.texture }, glyphs: { value: null }, size: { value: new Vector2() }, cell: { value: new Vector2() },
      count: { value: RAMP.length }, light: { value: 0 },
    },
  })
  const quad = new Scene().add(new Mesh(new PlaneGeometry(2, 2), screen))
  const flat = new OrthographicCamera()

  let width = 0, height = 0, frame = 0, last = 0, running = false, disposed = false
  let hovered: Item | null = null, press: { item: Item; x: number; y: number; moved: boolean } | null = null
  let shown: string | null = null, idleSince = 0, turnIndex = 0
  const mouse = new Vector2(9, 9), ray = new Raycaster(), floor = new Plane(new Vector3(0, 0, 1), 0), point = new Vector3(), previous = new Vector3()

  function setTheme(next: Theme) {
    const p = palettes[next]
    for (const [name, uniform] of Object.entries(tints)) uniform.value.copy(rgb(p[name as Tint]))
    screen.uniforms.light.value = next === 'light' ? 1 : 0
    // Tanpa konversi warna: nilai yang ditulis sama dengan nilai yang tampil.
    const { x, y, z } = rgb(p.ground)
    renderer.setClearColor(0, 0)
    ground = [x, y, z]
    if (!running) draw()
  }
  let ground = [0, 0, 0]

  function resize() {
    width = host.clientWidth
    height = host.clientHeight
    if (!width || !height) return
    const ratio = Math.min(devicePixelRatio, width > 1600 ? 1.25 : 1.75)
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
    const w = Math.round(width * ratio), h = Math.round(height * ratio)
    target.setSize(w, h)
    const cw = Math.round((width < 640 ? 4.5 : 6) * ratio), ch = Math.round((width < 640 ? 7.5 : 10) * ratio)
    screen.uniforms.size.value.set(w, h)
    screen.uniforms.cell.value.set(cw, ch)
    screen.uniforms.glyphs.value?.dispose()
    screen.uniforms.glyphs.value = glyphAtlas(cw, ch)

    // Layar lebar: susunan 10 x 9 satuan di kanan. Layar sempit: 7 x 7,4 satuan di bagian bawah, setinggi ruang yang disisakan beranda.
    const large = width >= 1024, room = Math.min(width * 1.04, 448)
    arrange(large)
    const unit = large ? Math.min((Math.min(width, 1700) * 0.56) / 9.8, height / 9.2) : room / 7.5
    camera.aspect = width / height
    camera.position.z = height / unit / 2 / Math.tan((camera.fov * Math.PI) / 360)
    camera.updateProjectionMatrix()
    world.center.set(large ? (Math.min(width, 1440) * 0.215) / unit : 0, large ? 0 : (room / 2 - height / 2) / unit, 0)
    if (!running) draw()
  }

  function draw() {
    if (disposed || !width) return
    for (const { group, body } of items) {
      group.position.copy(body.position)
      group.quaternion.copy(body.rotation)
    }
    renderer.setRenderTarget(target)
    renderer.setClearColor(0, 0)
    const gl = renderer.getContext()
    renderer.clear()
    gl.clearColor(ground[0], ground[1], ground[2], 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    renderer.autoClear = false
    renderer.render(scene, camera)
    renderer.setRenderTarget(null)
    renderer.render(quad, flat)
  }

  const pick = () => {
    ray.setFromCamera(mouse, camera)
    const hit: Intersection | undefined = ray.intersectObjects(visible.map((item) => item.group), true)[0]
    return hit ? { item: items.find((i) => i.group === hit.object.parent)!, at: hit.point } : null
  }

  function label(item: Item | null) {
    if (shown !== (item?.slug ?? null)) events.onPoint((shown = item?.slug ?? null))
    if (!item) return
    point.copy(item.body.position).project(camera)
    const bottom = ((item.body.reach * 0.8) / (2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360))) * height
    events.onMove(((point.x + 1) / 2) * width, ((1 - point.y) / 2) * height + bottom)
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick)
    const delta = Math.min((now - last) / 1000, 0.05)
    last = now
    if (world.pointer.active) {
      ray.setFromCamera(mouse, camera)
      if (ray.ray.intersectPlane(floor, point)) {
        world.pointer.velocity.subVectors(point, previous).divideScalar(Math.max(delta, 0.004)).clampLength(0, 20)
        world.pointer.position.copy(point)
        previous.copy(point)
        if (world.grab) world.grab.target.set(point.x, point.y, 0.6)
      }
    }
    advance(world, delta)
    time.value = world.time
    if (world.pointer.active && !press) hovered = pick()?.item ?? null

    // Saat tidak disentuh, benda bergantian menunjukkan wujud dan namanya.
    let active = press?.item ?? hovered
    if (active) idleSince = now
    else if (now - idleSince > 1400) {
      const elapsed = now - idleSince - 1400
      turnIndex = Math.floor(elapsed / 3000)
      if (elapsed % 3000 < 2300) active = visible[(turnIndex * 4) % visible.length]
    }
    for (const item of items) item.reveal.value += ((item === active ? 1 : 0) - item.reveal.value) * (1 - Math.exp(-delta * 9))
    draw()
    label(active)
  }

  const locate = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect()
    mouse.set(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2)
  }
  const onMove = (e: PointerEvent) => {
    locate(e)
    if (!world.pointer.active) {
      ray.setFromCamera(mouse, camera)
      if (ray.ray.intersectPlane(floor, point)) previous.copy(point)
    }
    world.pointer.active = true
    if (press && !press.moved && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 6) {
      press.moved = true
      events.onGrab()
    }
    canvas.style.cursor = press ? 'grabbing' : hovered ? 'grab' : ''
  }
  const onLeave = () => {
    if (press) return
    world.pointer.active = false
    hovered = null
  }
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return
    locate(e)
    const hit = pick()
    if (!hit) return
    press = { item: hit.item, x: e.clientX, y: e.clientY, moved: false }
    if (still) return
    canvas.setPointerCapture(e.pointerId)
    world.pointer.active = true
    const { body } = hit.item
    const local = hit.at.sub(body.position).applyQuaternion(body.rotation.clone().invert())
    world.grab = { body, local, target: body.position.clone() }
  }
  const release = (open: boolean) => {
    if (!press) return
    const { item, moved } = press
    press = null
    world.grab = null
    if (moved) events.onThrow()
    else if (open) events.onOpen(item.slug)
  }
  const onUp = (e: PointerEvent) => {
    release(true)
    if (e.pointerType !== 'mouse') onLeave()
  }
  const onCancel = () => {
    release(false)
    onLeave()
  }
  host.addEventListener('pointermove', onMove)
  host.addEventListener('pointerleave', onLeave)
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', onCancel)

  const observer = new ResizeObserver(resize)
  setTheme(theme)
  resize()
  // Susunan awal yang sudah tenang untuk pengguna yang mengurangi gerakan.
  if (still) for (let i = 0; i < 200; i++) advance(world, 0.05)
  draw()
  if (broken) {
    renderer.dispose()
    throw new Error('Shader gagal dikompilasi')
  }
  observer.observe(host)

  return {
    setTheme,
    setRunning(next: boolean) {
      if (still || next === running || disposed) return
      running = next
      cancelAnimationFrame(frame)
      if (!next) return
      last = performance.now()
      idleSince ||= last
      frame = requestAnimationFrame(tick)
    },
    dispose() {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onCancel)
      scene.traverse((o) => {
        if (!(o instanceof Mesh)) return
        o.geometry.dispose()
        o.material.dispose()
      })
      screen.uniforms.glyphs.value?.dispose()
      screen.dispose()
      target.dispose()
      renderer.dispose()
    },
  }
}
