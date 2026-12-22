import { Quaternion, Vector3 } from 'three'

/** Bola penyusun bentuk tumbukan sebuah benda, dalam koordinat lokalnya. */
export type Ball = [x: number, y: number, z: number, radius: number]

export interface Body {
  home: Vector3
  position: Vector3
  velocity: Vector3
  rotation: Quaternion
  spin: Vector3
  balls: { local: Vector3; world: Vector3; radius: number }[]
  /** Jarak terjauh dari pusat, untuk menyaring pasangan yang pasti tidak bersentuhan. */
  reach: number
  mass: number
  inertia: number
}

export interface World {
  bodies: Body[]
  /** Pusat susunan. */
  center: Vector3
  /** Bola tak terlihat di posisi kursor. */
  pointer: { active: boolean; position: Vector3; velocity: Vector3; radius: number }
  /** Benda yang sedang dipegang dan titik pegangnya dalam koordinat lokal. */
  grab: { body: Body; local: Vector3; target: Vector3 } | null
  time: number
}

export function createBody(balls: Ball[], home: Vector3, position: Vector3): Body {
  const mass = balls.reduce((sum, b) => sum + b[3] ** 3, 0) * 4
  const reach = Math.max(...balls.map(([x, y, z, r]) => Math.hypot(x, y, z) + r))
  return {
    home,
    position,
    velocity: new Vector3(),
    rotation: new Quaternion(),
    spin: new Vector3(),
    balls: balls.map(([x, y, z, radius]) => ({ local: new Vector3(x, y, z), world: new Vector3(), radius })),
    reach,
    mass,
    inertia: 0.4 * mass * reach * reach,
  }
}

const normal = new Vector3(), armA = new Vector3(), armB = new Vector3(), relative = new Vector3(), scratch = new Vector3(), facing = new Vector3()
const turn = new Quaternion()

const place = (b: Body) => b.balls.forEach((ball) => ball.world.copy(ball.local).applyQuaternion(b.rotation).add(b.position))

/** Kecepatan titik di permukaan benda: gerak lurus ditambah putaran. */
const speedAt = (b: Body, arm: Vector3, out: Vector3) => out.crossVectors(b.spin, arm).add(b.velocity)

function push(b: Body, arm: Vector3, direction: Vector3, amount: number) {
  b.velocity.addScaledVector(direction, amount / b.mass)
  b.spin.addScaledVector(scratch.crossVectors(arm, direction), amount / b.inertia)
}

const lever = (b: Body, arm: Vector3) => 1 / b.mass + scratch.crossVectors(arm, normal).lengthSq() / b.inertia

function collide(a: Body, b: Body) {
  if (a.position.distanceToSquared(b.position) > (a.reach + b.reach) ** 2) return
  for (const p of a.balls)
    for (const q of b.balls) {
      const gap = p.radius + q.radius
      normal.subVectors(q.world, p.world)
      const distance = normal.length()
      if (distance >= gap || distance === 0) continue
      normal.divideScalar(distance)
      armA.copy(p.world).addScaledVector(normal, p.radius).sub(a.position)
      armB.copy(q.world).addScaledVector(normal, -q.radius).sub(b.position)
      const closing = speedAt(b, armB, relative).sub(speedAt(a, armA, new Vector3())).dot(normal)
      // Dorongan lembut sebanding kedalaman, ditambah pantulan kecil saat mendekat.
      const impulse = ((gap - distance) * 2.2 - Math.min(0, closing) * 1.3) / (lever(a, armA) + lever(b, armB))
      push(b, armB, normal, impulse)
      push(a, armA, normal, -impulse)
    }
}

function step(world: World, dt: number) {
  const { bodies, center, pointer, grab } = world
  world.time += dt
  bodies.forEach((b, i) => {
    place(b)
    const held = grab?.body === b
    b.velocity.addScaledVector(scratch.addVectors(center, b.home).sub(b.position), (held ? 0.4 : 1.7) * dt)
    b.velocity.z -= b.position.z * 3 * dt
    // Hanyut pelan supaya tidak pernah benar-benar diam.
    b.velocity.x += Math.sin(world.time * 0.5 + i * 2.1) * 0.22 * dt
    b.velocity.y += Math.cos(world.time * 0.43 + i * 1.7) * 0.28 * dt
    // Bagian depan perlahan kembali menghadap kamera, sedikit miring agar tebalnya terlihat.
    normal.set(0, 0, 1).applyQuaternion(b.rotation)
    facing.set(Math.sin(world.time * 0.35 + i * 1.9) * 0.55, 0.2 + Math.cos(world.time * 0.29 + i * 2.3) * 0.35, 1).normalize()
    b.spin.addScaledVector(scratch.crossVectors(normal, facing), 5 * dt)
    normal.set(0, 1, 0).applyQuaternion(b.rotation)
    b.spin.z += (normal.x - Math.sin(i * 4.1) * 0.22) * 2.4 * dt
  })

  for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) collide(bodies[i], bodies[j])

  // Kursor yang diam tidak mendorong, supaya benda di bawahnya tetap mudah diklik.
  const sweep = Math.min(1, pointer.velocity.length() / 6)
  if (pointer.active && !grab && sweep > 0.05)
    for (const b of bodies)
      for (const ball of b.balls) {
        normal.subVectors(ball.world, pointer.position)
        const depth = ball.radius + pointer.radius - normal.length()
        if (depth <= 0) continue
        normal.normalize()
        armA.subVectors(ball.world, b.position)
        push(b, armA, normal, depth * 9 * sweep * b.mass * dt)
        b.velocity.addScaledVector(pointer.velocity, 0.7 * dt)
      }

  if (grab) {
    const { body } = grab
    armA.copy(grab.local).applyQuaternion(body.rotation)
    relative.copy(grab.target).sub(armA).sub(body.position)
    const force = relative.multiplyScalar(60).sub(speedAt(body, armA, new Vector3()).multiplyScalar(11))
    const strength = force.length()
    if (strength > 0) push(body, armA, force.divideScalar(strength), strength * body.mass * 0.6 * dt)
  }

  for (const b of bodies) {
    b.velocity.multiplyScalar(Math.exp(-0.95 * dt)).clampLength(0, 14)
    b.spin.multiplyScalar(Math.exp(-1.1 * dt)).clampLength(0, 7)
    b.position.addScaledVector(b.velocity, dt)
    const angle = b.spin.length()
    if (angle > 1e-5) b.rotation.premultiply(turn.setFromAxisAngle(scratch.copy(b.spin).divideScalar(angle), angle * dt)).normalize()
  }
}

const STEP = 1 / 120
let rest = 0
/** Langkah tetap 120 Hz supaya geraknya sama di layar 60 maupun 144 Hz. */
export function advance(world: World, delta: number) {
  rest = Math.min(rest + delta, 0.05)
  for (; rest >= STEP; rest -= STEP) step(world, STEP)
}
