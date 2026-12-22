import { writeFileSync } from 'node:fs'

const url = 'https://ui.shadcn.com/r/registries.json'
const response = await fetch(url)
if (!response.ok) throw new Error(`${url} menjawab ${response.status}`)
const all = (await response.json()) as { name: string; homepage?: string; description?: string; health?: { hidden?: boolean } }[]
const items = all
  .filter((r) => r.homepage && /^https?:\/\//.test(r.homepage) && !r.health?.hidden)
  .map(({ name, homepage, description }) => ({ name, homepage, description: description ?? '' }))
if (items.length < 100) throw new Error(`Hanya ${items.length} registry terbaca; format sumbernya mungkin berubah`)
const fetchedAt = new Date().toLocaleDateString('id-ID', { dateStyle: 'long' })
writeFileSync('src/content/registries.json', JSON.stringify({ fetchedAt, items }, null, 1) + '\n')
console.log(`${items.length} dari ${all.length} registry disimpan`)
