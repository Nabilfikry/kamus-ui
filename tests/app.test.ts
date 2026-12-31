import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { defaultsOf, packagesOf, readValues, toSnippet, type Controls } from '@/lib/controls'
import { loadDemo } from '@/lib/load-demo'
import { topics } from '@/lib/registry'
import { loadSearch } from '@/lib/search'

const { searchTopics } = await loadSearch('id')
const top = (q: string, n = 3) => searchTopics(q).slice(0, n).map((t) => t.slug)

describe('pencarian', () => {
  it.each([
    ['accordion', 'accordion'],
    ['modal', 'dialog'],
    ['morphng', 'shape-morphing'],
    ['tombol berubah jadi dialog', 'shape-morphing'],
    ['kartu efek kaca', 'glassmorphism'],
    ['background bintik mengikuti kursor', 'interactive-dot-grid'],
    ['teks berjalan', 'marquee'],
    ['menu seperti macOS', 'floating-dock'],
  ])('"%s" menemukan %s di urutan pertama', (query, slug) => {
    expect(top(query, 1)).toEqual([slug])
  })
  // Cerita dengan bahasa santai dan tidak lengkap.
  it.each([
    ['itu loh yang kalau kita pencet tombol terus muncul kotak di tengah layar', 'dialog'],
    ['notif kecil di pojok yang nongol trus ilang sendiri', 'toast'],
    ['tulisan yang keliatan kaya lagi diketik', 'typewriter'],
    ['kotak abu abu kedip sebelum datanya muncul', 'skeleton'],
    ['background burem kayak kaca gitu', 'glassmorphism'],
    ['yg muter muter pas lagi loading', 'spinner-variants'],
    ['gue lagi nyari tombol yang nempel di pojok kanan bawah', 'fab'],
  ])('cerita "%s" menemukan %s di tiga teratas', (query, slug) => {
    expect(top(query)).toContain(slug)
  })
  it('mengembalikan kosong untuk kata acak', () => expect(searchTopics('zxqwvk')).toEqual([]))
  it('mengembalikan semua topik saat kosong', () => expect(searchTopics(' ')).toHaveLength(topics.length))
})

describe('nilai dari URL', () => {
  const controls: Controls = {
    n: { type: 'range', label: '', min: 0, max: 10, step: 1, default: 5 },
    s: { type: 'select', label: '', options: ['a', 'b'], default: 'a' },
    c: { type: 'color', label: '', default: '#ffffff' },
  }
  it('membatasi angka dan menolak nilai tidak sah', () => {
    const read = (q: string) => readValues(controls, new URLSearchParams(q))
    expect(read('n=99&s=b')).toEqual({ n: 10, s: 'b', c: '#ffffff' })
    expect(read(`n=abc&s=zzz&c=red'}`)).toEqual({ n: 5, s: 'a', c: '#ffffff' })
  })
})

describe('kode yang disalin', () => {
  const withDemo = topics.filter((t) => t.hasDemo)
  it.each(withDemo.map((t) => [t.slug, t] as const))('%s: setiap kontrol mengubah kodenya', async (_, topic) => {
    const source = readFileSync(`src/content/${topic.category}/${topic.slug}/demo.tsx`, 'utf8')
    const { controls = {} } = await loadDemo(topic)
    const code = toSnippet(source)
    expect(code).not.toContain('@/')
    expect(code).not.toMatch(/export const controls|import type \{ Controls/)
    expect(toSnippet(source, defaultsOf(controls))).toBe(code)
    for (const [name, c] of Object.entries(controls)) {
      const other =
        c.type === 'range' ? (c.default === c.min ? c.max : c.min)
        : c.type === 'toggle' ? !c.default
        : c.type === 'color' ? '#123456'
        : c.options.find((o) => o !== c.default)!
      const literal = typeof other === 'string' ? `'${other}'` : other
      const signature = /export default function \w+\(\{([\s\S]*?)\}\)/.exec(toSnippet(source, { [name]: other }))![1]
      expect(signature).toContain(`${name} = ${literal}`)
    }
  })
  it('mendaftar paket npm tanpa react', () => {
    expect(packagesOf(`import { x } from 'react'\nimport { m } from 'motion/react'\nimport { D } from 'radix-ui'`)).toEqual(['motion', 'radix-ui'])
  })
})
