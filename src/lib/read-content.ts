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
type TermEn = string | { definition: string; aliases?: string[]; replacedBy?: string }

/**
 * Membaca dan memeriksa semua isi. Melempar satu error berisi seluruh masalah.
 * Untuk bahasa Inggris, teksnya ditimpa terjemahan di `src/content/en`; slug, label, dan tautan tetap sama.
 */
export function readContent(root: string, lang: Lang = 'id') {
  const problems: string[] = []
  const english = <T>(file: string): Record<string, T> => {
    const path = join(root, 'en', file)
    return lang === 'en' && existsSync(path) ? (parse(readFileSync(path, 'utf8')) ?? {}) : {}
  }
  const missing = (what: string) => lang === 'en' && !process.env.DRAFT && problems.push(`en/${what}: belum diterjemahkan`)
  const unused = (file: string, keys: Iterable<string>, known: { has(key: string): boolean }) => {
    for (const key of keys) if (!known.has(key)) problems.push(`en/${file}: "${key}" tidak ada di versi Indonesia`)
  }
  const topics: Topic[] = []
  const texts: TopicText[] = []
  const details = new Map<string, TopicDetail>()

  for (const category of categoryIds) {
    const dir = join(root, category)
    if (!existsSync(dir)) continue
    const translations = english<TopicEn>(`topik/${category}.yaml`)
    for (const slug of readdirSync(dir).sort()) {
      const at = `${category}/${slug}`
      const file = join(dir, slug, 'index.mdx')
      if (!existsSync(file)) {
        problems.push(`${at}: index.mdx tidak ada`)
        continue
      }
      const match = /^---\r?\n([\s\S]*?)\r?\n---([\s\S]*)$/.exec(readFileSync(file, 'utf8'))
      const original = ((match && parse(match[1])) ?? {}) as TopicDetail
      const translation = translations[slug]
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
  for (const category of categoryIds)
    unused(`topik/${category}.yaml`, Object.keys(english(`topik/${category}.yaml`)), details)
  for (const [slug, meta] of details)
    for (const related of meta.related ?? [])
      if (!details.has(related)) problems.push(`${slug}: topik terkait "${related}" tidak ditemukan`)

  const list = <T>(dir: string, id: string): T[] => {
    const file = join(root, dir, `${id}.yaml`)
    return existsSync(file) ? (parse(readFileSync(file, 'utf8')) ?? []) : []
  }

  const terms = new Map<string, Term>()
  for (const { id: field } of fields) {
    const translations = english<TermEn>(`istilah/${field}.yaml`)
    for (const entry of list<Omit<Term, 'slug' | 'field' | 'aliases'> & { aliases?: string[] }>('istilah', field)) {
      const slug = slugify(String(entry.name))
      if (!entry.name || !entry.definition) problems.push(`istilah/${field}: "${entry.name}" tidak lengkap`)
      if (terms.has(slug)) problems.push(`istilah/${field}: "${entry.name}" sudah ada di ${terms.get(slug)!.field}`)
      const found = translations[slug]
      if (!found) missing(`istilah/${field}: ${slug}`)
      const translation = typeof found === 'string' ? { definition: found } : found
      const word = (text: string) => (lang === 'en' ? text.replace(/ dan /g, ' and ') : text)
      const aliases = (entry.aliases ?? []).map(word)
      terms.set(slug, { ...entry, aliases, ...translation, name: word(String(entry.name)), replacedBy: translation?.replacedBy ?? (entry.replacedBy && word(entry.replacedBy)), slug, field })
    }
    unused(`istilah/${field}.yaml`, Object.keys(translations), terms)
  }

  const sources = new Map<string, Source>()
  const urls = new Set<string>()
  const descriptions = english<string>('sumber.yaml')
  const stacks = english<string>('stack.yaml')
  for (const { id: kind } of sourceKinds)
    for (const entry of list<Omit<Source, 'id' | 'kind' | 'stack'> & { stack?: string[] }>('sumber', kind)) {
      const id = slugify(String(entry.name))
      const url = entry.url?.replace(/\/$/, '')
      if (!entry.name || !entry.description || !/^https:\/\//.test(url ?? ''))
        problems.push(`sumber/${kind}: "${entry.name}" tidak lengkap`)
      if (sources.has(id) || urls.has(url)) problems.push(`sumber/${kind}: "${entry.name}" ganda`)
      urls.add(url)
      if (!descriptions[id]) missing(`sumber.yaml: ${id}`)
      sources.set(id, { ...entry, description: descriptions[id] ?? entry.description, name: String(entry.name), stack: (entry.stack ?? []).map((name) => stacks[name] ?? name), id, kind })
    }
  unused('sumber.yaml', Object.keys(descriptions), sources)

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

  const trends: Trend[] = existsSync(join(root, 'tren.yaml')) ? (parse(readFileSync(join(root, 'tren.yaml'), 'utf8')) ?? []) : []
  for (const trend of trends) {
    if (!trend.name || !trend.summary || !trend.summaryEn) problems.push(`tren.yaml: "${trend.name}" tidak lengkap`)
    if (!trendStatuses.some((s) => s.id === trend.status)) problems.push(`tren.yaml: status "${trend.status}" tidak dikenal`)
    for (const slug of trend.topics ?? []) if (!details.has(slug)) problems.push(`tren.yaml: topik "${slug}" tidak ditemukan`)
  }

  if (problems.length) throw new Error(`Isi bermasalah:\n- ${problems.join('\n- ')}`)
  return {
    topics, texts, terms: [...terms.values()], sources: [...sources.values()], links, details, counts: { terms: terms.size, sources: sources.size },
    trends,
    trendsUpdated: existsSync(join(root, 'tren-diperbarui.yaml')) ? String(parse(readFileSync(join(root, 'tren-diperbarui.yaml'), 'utf8'))?.date ?? '') : '',
  }
}
