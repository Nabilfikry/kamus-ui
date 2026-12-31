import type { MetadataRoute } from 'next'
import { content } from '@/lib/content'
import { langs } from '@/lib/lang'
import { topics, topicsByCategory } from '@/lib/registry'
import { absolute, alternatesOf } from '@/lib/seo'

/** Playground dan pratinjau tidak ikut: isinya sudah diwakili halaman topik. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...['/', '/docs', '/galeri', '/tren', '/istilah', '/sumber', '/prompt', '/suara'],
    ...topicsByCategory.map((c) => `/kategori/${c.id}`),
    ...topics.map((t) => `/docs/${t.slug}`),
    ...content('id').terms.map((t) => `/istilah/${t.slug}`),
  ]
  return langs.flatMap((lang) => paths.map((path) => ({ url: absolute(lang, path), alternates: { languages: alternatesOf(path) } })))
}
