import Fuse, { type FuseOptionKey } from 'fuse.js'
import sources from 'virtual:content/sources'
import terms from 'virtual:content/terms'
import texts from 'virtual:content/texts'
import { categoryLabel, topics } from './registry'
import type { Source, Term, Topic, TopicText } from './topic'

const stopwords = new Set(
  'yang dan di ke dari untuk pada saat jadi menjadi dengan atau ini itu kalau pas buat bisa ada adalah cara seperti ketika apa sebuah satu'.split(' '),
)

/** Mencari per kata lalu menjumlahkan skornya, supaya kalimat deskriptif tetap ketemu. */
function createSearch<T>(items: T[], keys: FuseOptionKey<T>[], names: (item: T) => string[]) {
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
    const words = q.split(/[\s,./]+/).filter(Boolean)
    const meaningful = words.filter((w) => !stopwords.has(w))
    const tokens = meaningful.length ? meaningful : words

    const hits = new Map<T, { score: number; matched: number }>()
    for (const token of tokens)
      for (const { item, score = 1 } of fuse.search(token)) {
        const hit = hits.get(item) ?? { score: 0, matched: 0 }
        hit.score += 1 - score
        hit.matched += 1
        hits.set(item, hit)
      }
    const bonus = (item: T) => {
      const all = names(item).map((n) => n.toLowerCase())
      const starts = all.filter((n) => n.startsWith(q))
      // Nama yang lebih pendek lebih dekat dengan kata yang dicari.
      return all[0] === q ? 12 : all.includes(q) ? 10 : starts.length ? 3 + (3 * q.length) / Math.min(...starts.map((n) => n.length)) : 0
    }
    const needed = Math.ceil(tokens.length / 2)
    return [...hits]
      .filter(([, h]) => h.matched >= needed)
      .map(([item, h]) => ({ item, total: h.score + h.matched * 0.5 + bonus(item) }))
      .sort((a, b) => b.total - a.total)
      .map((h) => h.item)
  }
}

export type FullTopic = Topic & TopicText & { categoryName: string }
const textBySlug = new Map(texts.map((t) => [t.slug, t]))
export const fullTopics: FullTopic[] = topics.map((t) => ({ ...t, ...textBySlug.get(t.slug)!, categoryName: categoryLabel(t.category) }))

export const searchTopics = createSearch<FullTopic>(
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
)
export const searchTerms = createSearch<Term>(
  terms,
  [
    { name: 'name', weight: 5 },
    { name: 'aliases', weight: 4 },
    { name: 'definition', weight: 1 },
  ],
  (t) => [t.name, ...t.aliases],
)
export const searchSources = createSearch<Source>(
  sources,
  [
    { name: 'name', weight: 5 },
    { name: 'stack', weight: 2 },
    { name: 'description', weight: 1 },
    { name: 'url', weight: 1 },
  ],
  (s) => [s.name],
)
export { sources, terms }
