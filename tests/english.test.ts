import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { indonesianPath, localPath } from '@/lib/lang'
import { categories } from '@/lib/topic'
import { loadSearch } from '@/lib/search'
import { loadDemo } from '@/lib/load-demo'
import { topics } from '@/lib/registry'

const id = await loadSearch('id')
const en = await loadSearch('en')

describe('alamat dua bahasa', () => {
  const paths = ['/', '/docs', '/docs/dialog', '/galeri', '/tren', '/istilah/closure', '/sumber', '/prompt', '/suara', '/playground/dialog', '/pratinjau/dialog', ...categories.map((c) => `/kategori/${c.id}`)]
  it.each(paths)('%s kembali ke alamat asalnya', (path) => {
    expect(localPath('id', path)).toBe(path)
    expect(localPath('en', path)).toMatch(/^\/en(\/|$)/)
    expect(indonesianPath(localPath('en', path))).toBe(path)
  })
  it('mempertahankan query', () => expect(localPath('en', '/galeri?kategori=chart')).toBe('/en/gallery?kategori=chart'))
})

describe('isi Inggris', () => {
  it('sama lengkapnya dengan versi Indonesia', () => {
    expect(en.terms.map((t) => t.slug)).toEqual(id.terms.map((t) => t.slug))
    expect(en.sources).toHaveLength(id.sources.length)
  })
  it.each(`
button turns into a dialog = shape-morphing
box in the middle of the screen covering the page = dialog
text typed one letter at a time = typewriter
card tilts toward the cursor = tilt-card
gray placeholder while loading = skeleton
background moves slower on scroll = parallax
three dots menu = dropdown-menu
right click menu = context-menu
stock price chart = candlestick-chart
spinning globe = globe
`.trim().split('\n').map((l) => l.split(' = ')))('"%s" menemukan %s di tiga teratas', (query, slug) => {
    expect(en.searchTopics(query).slice(0, 3).map((t) => t.slug)).toContain(slug)
  })
  it('kontrol demo punya nama, batas, dan pilihan sebanyak versi Indonesia', { timeout: 30_000 }, async () => {
    for (const topic of topics.filter((t) => t.hasDemo)) {
      const [a, b] = await Promise.all([loadDemo(topic, 'id'), loadDemo(topic, 'en')])
      const shape = (controls = {}) => Object.entries(controls as Record<string, { type: string; options?: string[] }>).map(([name, c]) => [name, c.type, c.options?.length])
      expect(shape(b.controls), topic.slug).toEqual(shape(a.controls))
      for (const c of Object.values(b.controls ?? {})) if (c.type === 'select') {
        expect(new Set(c.options).size, topic.slug).toBe(c.options.length)
        expect(c.options, topic.slug).toContain(c.default)
      }
    }
  })
  // Kunci data, id SVG, dan nama area grid harus tetap cocok dengan pasangannya setelah diterjemahkan.
  it.each(topics.filter((t) => t.hasDemo).map((t) => t.slug))('%s: rujukan di dalam kode tidak terputus', (slug) => {
    const code = readFileSync(`src/generated/en/${slug}.tsx`, 'utf8')
    for (const [, id] of code.matchAll(/url\(#([\w-]+)\)/g)) expect(code).toContain(`id="${id}"`)
    for (const [, key] of code.matchAll(/dataKey="(\w+)"/g)) expect(code.replaceAll(`dataKey="${key}"`, '')).toMatch(new RegExp(`\\b${key}\\b`))
    const areas = /gridTemplateAreas|gridTemplate:/.test(code) ? [...code.matchAll(/gridArea: '(\w+)'/g)] : []
    for (const [, area] of areas) expect(code).toMatch(new RegExp(`"[^"']*\\b${area}\\b[^"']*"`))
  })
})
