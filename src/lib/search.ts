import Fuse, { type FuseOptionKey } from 'fuse.js'
import { useLang } from './i18n'
import type { Lang } from './lang'
import { categoryLabel, topics, topicTitle } from './registry'
import type { Source, Term, Topic, TopicText } from './topic'
import { preload, useLoaded } from './use-loaded'
import { tokenize } from './query'

/** Mencari per kata lalu menjumlahkan skornya, supaya kalimat deskriptif tetap ketemu. */
function createSearch<T>(lang: Lang, items: T[], keys: FuseOptionKey<T>[], names: (item: T) => string[]) {
  const fuse = new Fuse(items, {
    includeScore: true,
    ignoreLocation: true,
    ignoreFieldNorm: true,
    threshold: 0.2,
    minMatchCharLength: 2,
    keys,
  })
  return (query: string): T[] => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    const tokens = tokenize(q, lang)
    const hits = new Map<T, { score: number; matched: number }>()
    for (const forms of tokens) {
      // Satu kata dihitung sekali per hasil, memakai bentuk yang paling cocok.
      const best = new Map<T, number>()
      for (const { text, weight } of forms)
        for (const { item, score = 1 } of fuse.search(text)) best.set(item, Math.max(best.get(item) ?? 0, (1 - score) * weight))
      // Kata yang jarang ("skeleton") lebih menentukan daripada kata yang ada di mana-mana ("tombol").
      const rarity = Math.log(1 + items.length / Math.max(best.size, 1))
      for (const [item, score] of best) {
        const hit = hits.get(item) ?? { score: 0, matched: 0 }
        hit.score += score * rarity
        hit.matched += 1
        hits.set(item, hit)
      }
    }
    const bonus = (item: T) => {
      const all = names(item).map((n) => n.toLowerCase())
      const starts = all.filter((n) => n.startsWith(q))
      // Nama yang lebih pendek lebih dekat dengan kata yang dicari.
      return all[0] === q ? 12 : all.includes(q) ? 10 : starts.length ? 3 + (3 * q.length) / Math.min(...starts.map((n) => n.length)) : 0
    }
    // Cerita panjang memuat banyak kata sampingan, jadi tiga kata yang cocok sudah cukup.
    const needed = Math.min(Math.ceil(tokens.length / 2), 3)
    return [...hits]
      .filter(([, h]) => h.matched >= needed)
      .map(([item, h]) => ({ item, total: h.score + h.matched * 0.5 + bonus(item) }))
      .sort((a, b) => b.total - a.total)
      .map((h) => h.item)
  }
}

export type FullTopic = Topic & TopicText & { categoryName: string }

function build(lang: Lang, texts: TopicText[], terms: Term[], sources: Source[]) {
  const textBySlug = new Map(texts.map((t) => [t.slug, t]))
  const fullTopics: FullTopic[] = topics.map((t) => ({ ...t, ...textBySlug.get(t.slug)!, title: topicTitle(t, lang), categoryName: categoryLabel(t.category, lang) }))
  return {
    terms,
    sources,
    searchTopics: createSearch<FullTopic>(
      lang,
      fullTopics,
      [
        { name: 'title', weight: 5 },
        { name: 'aliases', weight: 4 },
        { name: 'keywords', weight: 3 },
        { name: 'known', weight: 2.5 },
        { name: 'summary', weight: 1 },
        { name: 'categoryName', weight: 0.5 },
      ],
      (t) => [t.title, ...t.aliases, ...t.known],
    ),
    searchTerms: createSearch<Term>(
      lang,
      terms,
      [
        { name: 'name', weight: 5 },
        { name: 'aliases', weight: 4 },
        { name: 'definition', weight: 1 },
      ],
      (t) => [t.name, ...t.aliases],
    ),
    searchSources: createSearch<Source>(
      lang,
      sources,
      [
        { name: 'name', weight: 5 },
        { name: 'stack', weight: 2 },
        { name: 'description', weight: 1 },
        { name: 'url', weight: 1 },
      ],
      (s) => [s.name],
    ),
  }
}
export type SearchIndex = ReturnType<typeof build>

/** Data dan indeks pencarian satu bahasa, dimuat hanya saat dibutuhkan. */
export async function loadSearch(lang: Lang): Promise<SearchIndex> {
  const [texts, terms, sources] = await (lang === 'en'
    ? Promise.all([import('@/generated/texts.en.json'), import('@/generated/terms.en.json'), import('@/generated/sources.en.json')])
    : Promise.all([import('@/generated/texts.id.json'), import('@/generated/terms.id.json'), import('@/generated/sources.id.json')]))
  return build(lang, texts.default, terms.default as Term[], sources.default as Source[])
}

export const preloadSearch = (lang: Lang) => preload(`search:${lang}`, () => loadSearch(lang))

export function useSearch() {
  const lang = useLang()
  return useLoaded(`search:${lang}`, () => loadSearch(lang))
}
