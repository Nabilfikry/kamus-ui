import { Vector3 } from 'three'
import { describe, expect, it } from 'vitest'
import { advance, createBody, type World } from '@/hero/physics'
import { pieces } from '@/hero/shapes'
import { findTopic } from '@/lib/registry'

const world = (bodies: World['bodies']): World => ({
  bodies, center: new Vector3(), grab: null, time: 0,
  pointer: { active: false, position: new Vector3(), velocity: new Vector3(), radius: 0.5 },
})

describe('hiasan beranda', () => {
  it('setiap benda menunjuk topik yang ada', () => {
    for (const { slug } of pieces()) expect(findTopic(slug), slug).toBeDefined()
  })
  it('benda yang terlempar kembali ke dekat tempatnya', () => {
    const body = createBody([[0, 0, 0, 0.5]], new Vector3(1, 1, 0), new Vector3(9, -7, 3))
    body.velocity.set(14, 5, -6)
    const w = world([body])
    for (let i = 0; i < 900; i++) advance(w, 1 / 60)
    expect(body.position.distanceTo(body.home)).toBeLessThan(0.6)
  })
  it('benda yang bertumpuk saling memisah', () => {
    const [a, b] = [-0.2, 0.2].map((x) => createBody([[0, 0, 0, 0.5]], new Vector3(x, 0, 0), new Vector3(x, 0, 0)))
    const w = world([a, b])
    for (let i = 0; i < 600; i++) advance(w, 1 / 60)
    expect(a.position.distanceTo(b.position)).toBeGreaterThan(0.75)
  })
})
