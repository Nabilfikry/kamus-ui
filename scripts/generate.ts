/** Mengubah src/content menjadi data siap pakai di src/generated. Berjalan otomatis sebelum dev, build, dan test. */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { parse } from 'yaml'
import { langs } from '../src/lib/lang.ts'
import { readContent } from '../src/lib/read-content.ts'
import { piecesOf } from './demo-text.ts'

const root = join(import.meta.dirname, '..')
const out = join(root, 'src/generated')

/** Hanya menulis bila isinya berubah, supaya server dev tidak memuat ulang tanpa alasan. */
function write(file: string, text: string) {
  const path = join(out, file)
  if (existsSync(path) && readFileSync(path, 'utf8') === text) return
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, text)
}
const json = (file: string, value: unknown) => write(file, JSON.stringify(value))

const demoFile = join(root, 'src/content/en/demo.yaml')
/** Teks demo Indonesia → Inggris. Kunci "slug: teks" berlaku untuk satu demo saja. */
const demoText = new Map<string, string>(existsSync(demoFile) ? Object.entries(parse(readFileSync(demoFile, 'utf8')) ?? {}) : [])

function translateDemo(slug: string, code: string) {
  const find = (text: string) => demoText.get(`${slug}: ${text}`) ?? demoText.get(text)
  let result = code
  for (const piece of piecesOf(code).sort((a, b) => b.start - a.start)) {
    const text = find(piece.text)
    if (text === undefined) continue
    const raw = code.slice(piece.start, piece.end)
    const quote = raw[0]
    const value =
      piece.kind === 'string' && quote === '"' ? `"${text.replace(/"/g, '&quot;')}"`
      : piece.kind === 'string' ? `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`
      : piece.kind === 'key' ? (/^[\w$]+$/.test(text) ? text : undefined)
      : piece.kind === 'comment' ? raw.replace(raw.replace(/^(\/\/|\/\*+)\s*|\s*\*\/$/g, ''), () => text)
      : piece.kind === 'jsx' ? text.replace(/[{}<>]/g, (c) => `{'${c}'}`)
      : text
    if (value === undefined) throw new Error(`${slug}: "${piece.text}" dipakai sebagai kunci, jadi terjemahannya harus satu kata`)
    result = result.slice(0, piece.start) + value + result.slice(piece.end)
  }
  return result
}

const [id, en] = langs.map((lang) => readContent(join(root, 'src/content'), lang))
json('topics.json', id.topics.map((topic, i) => (en.topics[i].title === topic.title ? topic : { ...topic, titleEn: en.topics[i].title })))
json('counts.json', id.counts)
json('links.json', id.links)
json('play-layers.json', readFileSync(join(root, 'src/lib/play-layers.ts'), 'utf8'))
for (const [lang, content] of [['id', id], ['en', en]] as const) for (const part of ['texts', 'terms', 'sources'] as const) json(`${part}.${lang}.json`, content[part])

const withDemo = id.topics.filter((t) => t.hasDemo)
for (const { slug, category } of withDemo) write(`en/${slug}.tsx`, translateDemo(slug, readFileSync(join(root, 'src/content', category, slug, 'demo.tsx'), 'utf8')))
const imports = (path: (topic: (typeof withDemo)[number]) => string) => withDemo.map((t) => `    '${t.slug}': () => import('${path(t)}'),`).join('\n')
write(
  'demos.ts',
  `// Dibuat otomatis oleh scripts/generate.ts. Jangan diubah.
type Loaders = Record<string, () => Promise<unknown>>
export const demos: Record<'id' | 'en', Loaders> = {
  id: {
${imports((t) => `../content/${t.category}/${t.slug}/demo`)}
  },
  en: {
${imports((t) => `./en/${t.slug}`)}
  },
}
`,
)
