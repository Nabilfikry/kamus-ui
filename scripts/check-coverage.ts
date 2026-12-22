/** Membandingkan isi kamus dengan daftar rujukan di scripts/coverage. Jalankan: npm run check:coverage */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { readContent } from '../plugins/topic-registry.ts'

const read = <T>(file: string): T => JSON.parse(readFileSync(join(import.meta.dirname, 'coverage', file), 'utf8'))
const lists = read<Record<string, string[]>>('daftar.json')
/** Nama → slug topik, atau "!alasan" bila sengaja tidak dibuatkan topik. */
const matches = read<Record<string, Record<string, string>>>('padanan.json')
const { topics, texts, terms } = readContent(join(import.meta.dirname, '../src/content'))

const plain = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '').replace(/s$/, '')
const known = new Set<string>()
for (const [i, t] of topics.entries()) for (const name of [t.title, t.slug, ...texts[i].aliases]) known.add(plain(name))
for (const t of terms) for (const name of [t.name, ...t.aliases]) for (const part of [name, ...name.split(/ dan |, |\//)]) known.add(plain(part))
const slugs = new Set(topics.map((t) => t.slug))
const showAll = process.argv.includes('--semua')

console.log(`${topics.length} topik, ${terms.length} istilah\n`)
for (const [source, names] of Object.entries(lists)) {
  const map = matches[source] ?? {}
  const skipped = names.filter((n) => map[n]?.startsWith('!'))
  const missing = names.filter((n) => !known.has(plain(n)) && !map[n])
  const broken = names.filter((n) => map[n] && !map[n].startsWith('!') && !slugs.has(map[n]))
  console.log(`${source}: ${names.length - missing.length - skipped.length} dari ${names.length}, ${skipped.length} dilewati dengan alasan, ${missing.length} belum ada`)
  if (showAll) for (const n of skipped) console.log(`  - ${n}: ${map[n].slice(1)}`)
  if (missing.length && (showAll || missing.length <= 20)) console.log(`  ${missing.join(' | ')}`)
  if (broken.length) {
    console.error(`  Padanan rusak: ${broken.join(', ')}`)
    process.exitCode = 1
  }
}
