import 'server-only'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Lang } from './lang'
import { readContent } from './read-content'
import type { Topic } from './topic'

// Berkasnya hanya dibaca saat build, jadi tidak perlu ikut dilacak bundler.
const file = (path: string) => join(/* turbopackIgnore: true */ process.cwd(), path)
const root = file('src/content')
const cache = new Map<Lang, ReturnType<typeof readContent>>()

/** Isi lengkap, hanya dibaca di server saat halaman dibuat. */
export function content(lang: Lang) {
  let found = process.env.NODE_ENV === 'production' ? cache.get(lang) : undefined
  if (!found) cache.set(lang, (found = readContent(root, lang)))
  return found
}

/** Kode demo dalam bahasa yang diminta, atau teks kosong bila topiknya tidak punya demo. */
export const demoSource = (lang: Lang, topic: Topic) =>
  topic.hasDemo ? readFileSync(file(lang === 'en' ? `src/generated/en/${topic.slug}.tsx` : `src/content/${topic.category}/${topic.slug}/demo.tsx`), 'utf8') : ''

