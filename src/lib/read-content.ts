import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import type { Lang } from './lang.ts'
import {
  allTags,
  categoryIds,
  fields,
  sourceKinds,
  trendStatuses,
  type ExternalLinks,
  type Source,
  type Term,
  type Topic,
  type TopicDetail,
  type TopicText,
  type Trend,
} from './topic.ts'

export const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/&/g, ' dan ')
    .replace(/\+/g, ' plus ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const isList = (value: unknown) => Array.isArray(value) && value.every((v) => typeof v === 'string')

type TopicEn = Partial<Pick<TopicDetail, 'title' | 'aliases' | 'use' | 'avoid' | 'a11y'>> & { summary: string; keywords?: string[]; body: string }
type TermEn = { definition: string; aliases?: string[]; replacedBy?: string }

/** Panel admin menulis teks kosong sebagai ""; itu berarti "ikut versi Indonesia". */
const filled = <T extends object>(entry: T | undefined) =>
  entry && (Object.fromEntries(Object.entries(entry).filter(([, v]) => v !== '' && v != null)) as Partial<T>)

/**
 * Membaca dan memeriksa semua isi. Melempar satu error berisi seluruh masalah.
 * Untuk bahasa Inggris, teksnya ditimpa isian `en` di berkas yang sama; slug, label, dan tautan tetap sama.
 */
export function readContent(root: string, lang: Lang = 'id') {
  const problems: string[] = []
  const missing = (what: string) => lang === 'en' && !process.env.DRAFT && problems.push(`en/${what}: belum diterjemahkan`)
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
      const match = /^---\r?\n([\s\S]*?)\r?\n---([\s\S]*)$/.exec(readFileSync(file, 'utf8'))
      const { en, ...original } = ((match && parse(match[1])) ?? {}) as TopicDetail & { en?: TopicEn }
      const translation = lang === 'en' && en?.summary ? (filled(en) as TopicEn) : undefined
      if (!translation) missing(`topik/${at}`)
      const meta: TopicDetail = {
        ...original,
        ...translation,
        // Kata kunci Indonesia tidak berguna di pencarian Inggris.
        keywords: lang === 'en' ? translation?.keywords : original.keywords,
        body: (translation?.body ?? match?.[2] ?? '').trim().split(/\r?\n\s*\r?\n/),
      }
      for (const field of ['use', 'avoid', 'a11y'] as const)
        if (translation && (original[field]?.length ?? 0) !== (translation[field]?.length ?? 0)) problems.push(`en/topik/${at}: jumlah "${field}" berbeda`)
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

  const load = (path: string) => (existsSync(join(root, path)) ? parse(readFileSync(join(root, path), 'utf8')) : undefined)
  const list = <T>(path: string): T[] => load(path)?.items ?? []

  const terms = new Map<string, Term>()
  for (const { id: field } of fields) {
    for (const { en, ...entry } of list<Omit<Term, 'slug' | 'field' | 'aliases'> & { aliases?: string[]; en?: TermEn }>(`istilah/${field}.yaml`)) {
      const slug = slugify(String(entry.name))
      if (!entry.name || !entry.definition) problems.push(`istilah/${field}: "${entry.name}" tidak lengkap`)
      if (terms.has(slug)) problems.push(`istilah/${field}: "${entry.name}" sudah ada di ${terms.get(slug)!.field}`)
      if (!en?.definition) missing(`istilah/${field}: ${slug}`)
      const translation = lang === 'en' && en?.definition ? (filled(en) as TermEn) : undefined
      const word = (text: string) => (lang === 'en' ? text.replace(/ dan /g, ' and ') : text)
      const aliases = (entry.aliases ?? []).map(word)
      terms.set(slug, { ...entry, aliases, ...translation, name: word(String(entry.name)), replacedBy: translation?.replacedBy ?? (entry.replacedBy && word(entry.replacedBy)), slug, field })
    }
  }

  const sources = new Map<string, Source>()
  const urls = new Set<string>()
  const stacks: Record<string, string> = lang === 'en' ? (load('en/stack.yaml') ?? {}) : {}
  for (const { id: kind } of sourceKinds)
    for (const { descriptionEn, ...entry } of list<Omit<Source, 'id' | 'kind' | 'stack'> & { stack?: string[]; descriptionEn?: string }>(`sumber/${kind}.yaml`)) {
      const id = slugify(String(entry.name))
      const url = entry.url?.replace(/\/$/, '')
      if (!entry.name || !entry.description || !/^https:\/\//.test(url ?? ''))
        problems.push(`sumber/${kind}: "${entry.name}" tidak lengkap`)
      if (sources.has(id) || urls.has(url)) problems.push(`sumber/${kind}: "${entry.name}" ganda`)
      urls.add(url)
      if (!descriptionEn) missing(`sumber/${kind}: ${id}`)
      sources.set(id, { ...entry, description: (lang === 'en' && descriptionEn) || entry.description, name: String(entry.name), stack: (entry.stack ?? []).map((name) => stacks[name] ?? name), id, kind })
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

  const trends = list<Trend>('tren.yaml')
  for (const trend of trends) {
    if (!trend.name || !trend.summary || !trend.summaryEn) problems.push(`tren.yaml: "${trend.name}" tidak lengkap`)
    if (!trendStatuses.some((s) => s.id === trend.status)) problems.push(`tren.yaml: status "${trend.status}" tidak dikenal`)
    for (const slug of trend.topics ?? []) if (!details.has(slug)) problems.push(`tren.yaml: topik "${slug}" tidak ditemukan`)
  }

  if (problems.length) throw new Error(`Isi bermasalah:\n- ${problems.join('\n- ')}`)
  return {
    topics, texts, terms: [...terms.values()], sources: [...sources.values()], links, details, counts: { terms: terms.size, sources: sources.size },
    trends,
    trendsUpdated: String(load('tren.yaml')?.updated ?? ''),
  }
}
