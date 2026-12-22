import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parse } from 'yaml'
import type { Plugin } from 'vite'
import {
  allTags,
  categoryIds,
  fields,
  sourceKinds,
  type ExternalLinks,
  type Source,
  type Term,
  type Topic,
  type TopicDetail,
  type TopicText,
} from '../src/lib/topic.ts'

export const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/&/g, ' dan ')
    .replace(/\+/g, ' plus ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const isList = (value: unknown) => Array.isArray(value) && value.every((v) => typeof v === 'string')

/** Membaca dan memeriksa semua isi. Melempar satu error berisi seluruh masalah. */
export function readContent(root: string) {
  const problems: string[] = []
  const topics: Topic[] = []
  const texts: TopicText[] = []
  const details = new Map<string, TopicDetail>()

  for (const category of categoryIds) {
    const dir = join(root, category)
    if (!existsSync(dir)) continue
    for (const slug of readdirSync(dir).sort()) {
      const at = `${category}/${slug}`
      const file = join(dir, slug, 'index.mdx')
      if (!existsSync(file)) {
        problems.push(`${at}: index.mdx tidak ada`)
        continue
      }
      const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'))
      const meta = ((match && parse(match[1])) ?? {}) as TopicDetail
      for (const field of ['title', 'summary'] as const)
        if (typeof meta[field] !== 'string') problems.push(`${at}: "${field}" harus teks`)
      for (const field of ['use', 'avoid'] as const)
        if (!isList(meta[field])) problems.push(`${at}: "${field}" harus daftar`)
      for (const field of ['aliases', 'keywords', 'tags', 'a11y', 'libraries', 'related'] as const)
        if (meta[field] !== undefined && !isList(meta[field])) problems.push(`${at}: "${field}" harus daftar teks`)
      for (const tag of meta.tags ?? []) if (!allTags.includes(tag)) problems.push(`${at}: label "${tag}" tidak dikenal`)
      if (details.has(slug)) problems.push(`${at}: slug dipakai lebih dari sekali`)

      const demo = join(dir, slug, 'demo.tsx')
      const hasDemo = existsSync(demo)
      const hasControls = hasDemo && readFileSync(demo, 'utf8').includes('export const controls')
      const { title, summary, aliases = [], keywords = [], tags = [], full = false } = meta
      topics.push({ slug, category, title, tags, hasDemo, hasControls, full })
      texts.push({ slug, summary, aliases, keywords, known: [] })
      details.set(slug, meta)
    }
  }
  for (const [slug, meta] of details)
    for (const related of meta.related ?? [])
      if (!details.has(related)) problems.push(`${slug}: topik terkait "${related}" tidak ditemukan`)

  const list = <T>(dir: string, id: string): T[] => {
    const file = join(root, dir, `${id}.yaml`)
    return existsSync(file) ? (parse(readFileSync(file, 'utf8')) ?? []) : []
  }

  const terms = new Map<string, Term>()
  for (const { id: field } of fields)
    for (const entry of list<Omit<Term, 'slug' | 'field' | 'aliases'> & { aliases?: string[] }>('istilah', field)) {
      const slug = slugify(String(entry.name))
      if (!entry.name || !entry.definition) problems.push(`istilah/${field}: "${entry.name}" tidak lengkap`)
      if (terms.has(slug)) problems.push(`istilah/${field}: "${entry.name}" sudah ada di ${terms.get(slug)!.field}`)
      terms.set(slug, { ...entry, name: String(entry.name), aliases: entry.aliases ?? [], slug, field })
    }

  const sources = new Map<string, Source>()
  const urls = new Set<string>()
  for (const { id: kind } of sourceKinds)
    for (const entry of list<Omit<Source, 'id' | 'kind' | 'stack'> & { stack?: string[] }>('sumber', kind)) {
      const id = slugify(String(entry.name))
      const url = entry.url?.replace(/\/$/, '')
      if (!entry.name || !entry.description || !/^https:\/\//.test(url ?? ''))
        problems.push(`sumber/${kind}: "${entry.name}" tidak lengkap`)
      if (sources.has(id) || urls.has(url)) problems.push(`sumber/${kind}: "${entry.name}" ganda`)
      urls.add(url)
      sources.set(id, { ...entry, name: String(entry.name), stack: entry.stack ?? [], id, kind })
    }

  const linksFile = join(root, 'tautan.yaml')
  const links: ExternalLinks = existsSync(linksFile) ? (parse(readFileSync(linksFile, 'utf8')) ?? {}) : {}
  for (const [slug, entries] of Object.entries(links)) {
    if (!details.has(slug)) problems.push(`tautan.yaml: topik "${slug}" tidak ditemukan`)
    for (const link of entries) {
      const source = sources.get(link.source)
      if (source) link.library = source.name
      else problems.push(`tautan.yaml: sumber "${link.source}" tidak ditemukan`)
    }
    const text = texts.find((t) => t.slug === slug)
    if (text) text.known = [...new Set(entries.map((link) => link.label))].filter((name) => name !== text.slug && !text.aliases.includes(name))
  }

  if (problems.length) throw new Error(`Isi bermasalah:\n- ${problems.join('\n- ')}`)
  return { topics, texts, terms: [...terms.values()], sources: [...sources.values()], links, counts: { terms: terms.size, sources: sources.size } }
}

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function topicRegistry(): Plugin {
  const prefix = 'virtual:content/'
  const parts = ['topics', 'texts', 'terms', 'sources', 'links', 'counts'] as const
  let root = ''
  let outDir = ''
  let cache: ReturnType<typeof readContent> | undefined
  const content = () => (cache ??= readContent(join(root, 'src/content')))

  return {
    name: 'topic-registry',
    configResolved(config) {
      root = config.root
      outDir = resolve(config.root, config.build.outDir)
    },
    buildStart() {
      cache = undefined
    },
    resolveId: (id) => (id.startsWith(prefix) ? `\0${id}` : undefined),
    load(id) {
      const part = parts.find((p) => id === `\0${prefix}${p}`)
      if (part) return `export default JSON.parse(${JSON.stringify(JSON.stringify(content()[part]))})`
    },
    configureServer(server) {
      const contentDir = join(root, 'src/content')
      const refresh = (file: string) => {
        if (!resolve(file).startsWith(contentDir)) return
        cache = undefined
        for (const part of parts) {
          const mod = server.moduleGraph.getModuleById(`\0${prefix}${part}`)
          if (mod) server.moduleGraph.invalidateModule(mod)
        }
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh).on('unlink', refresh)
      server.watcher.on('change', (file) => /\.(mdx|yaml)$/.test(file) && refresh(file))
    },
    /** Membuat HTML per halaman agar judul dan deskripsinya terbaca mesin pencari dan pratinjau tautan. */
    writeBundle: {
      sequential: true,
      order: 'post',
      handler() {
        const file = join(outDir, 'index.html')
        if (!existsSync(file)) return
        const template = readFileSync(file, 'utf8')
        const write = (path: string, title: string, description: string) => {
          const [t, d] = [escape(`${title} · Kamus UI`), escape(description)]
          const head =
            `<title data-static>${t}</title><meta data-static name="description" content="${d}" />` +
            `<meta property="og:title" content="${t}" /><meta property="og:description" content="${d}" />`
          mkdirSync(join(outDir, path), { recursive: true })
          writeFileSync(
            join(outDir, path, 'index.html'),
            template.replace(/<title data-static>[\s\S]*?<\/title>\s*<meta data-static[^>]*>/, () => head),
          )
        }
        const { topics, texts, terms } = content()
        topics.forEach((topic, i) => write(`docs/${topic.slug}`, topic.title, texts[i].summary))
        for (const term of terms) write(`istilah/${term.slug}`, term.name, term.definition)
      },
    },
  }
}
