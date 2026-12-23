import type { Metadata } from 'next'
import { localPath, type Lang } from './lang'
import { site } from './site'

export const absolute = (lang: Lang, path: string) => site.url + localPath(lang, path)

/** Alamat halaman yang sama dalam semua bahasa, untuk hreflang. */
export const alternatesOf = (path: string) => ({ id: absolute('id', path), en: absolute('en', path), 'x-default': absolute('id', path) })

interface Options {
  title: string
  description: string
  /** Halaman utama untuk isi yang sama, bila bukan halaman ini. */
  canonical?: string
  /** Judul dipakai apa adanya, tanpa nama situs di belakangnya. */
  bare?: boolean
  type?: 'website' | 'article'
}

/** Google memotong deskripsi di sekitar 155 huruf, jadi dipotong rapi di batas kata. */
const shorten = (text: string, max = 158) => (text.length <= max ? text : `${text.slice(0, text.lastIndexOf(' ', max - 1)).replace(/[.,;:]$/, '')}…`)

export function pageMeta(lang: Lang, path: string, { title, description, canonical = path, bare, type = 'website' }: Options): Metadata {
  const full = bare ? title : `${title} · ${site.name}`
  const text = shorten(description)
  const image = { url: `/og-${lang}.png`, width: 1200, height: 630, alt: site.name }
  return {
    title: full,
    description: text,
    alternates: { canonical: absolute(lang, canonical), languages: alternatesOf(canonical) },
    openGraph: { type, title: full, description: text, url: absolute(lang, path), siteName: site.name, locale: lang === 'en' ? 'en_US' : 'id_ID', alternateLocale: lang === 'en' ? 'id_ID' : 'en_US', images: [image] },
    twitter: { card: 'summary_large_image', title: full, description: text, images: [image.url] },
  }
}

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }} />
)

export const breadcrumbs = (lang: Lang, items: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(lang, path) })),
})
