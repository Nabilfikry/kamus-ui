import { categories } from './topic.ts'

export const langs = ['id', 'en'] as const
export type Lang = (typeof langs)[number]
/** Satu teks dalam dua bahasa. */
export type Text = Record<Lang, string>

/** Memilih teks menurut bahasa: t('Galeri', 'Gallery'). */
export const translate = (lang: Lang) => (id: string, en: string) => (lang === 'en' ? en : id)

const english: Record<string, string> = {
  galeri: 'gallery', tren: 'trends', istilah: 'glossary', sumber: 'resources', prompt: 'prompts', suara: 'sounds', kategori: 'category', pratinjau: 'preview',
}

/** Alamat ditulis dalam bahasa Indonesia di seluruh kode, lalu diubah di sini untuk versi Inggris. */
export function localPath(lang: Lang, path: string): string {
  if (lang === 'id') return path
  const [, first, rest = '', tail = ''] = /^\/([^/?#]*)(?:\/([^?#]*))?([?#].*)?$/.exec(path)!
  if (!first) return `/en${tail}`
  const child = first === 'kategori' ? categories.find((c) => c.id === rest)!.slug : rest
  return `/en/${english[first] ?? first}${child && `/${child}`}${tail}`
}

/** Kebalikan dari localPath, dipakai tombol ganti bahasa. */
export function indonesianPath(path: string): string {
  if (!/^\/en(\/|$)/.test(path)) return path
  const [first = '', rest] = path.slice(4).split('/')
  const base = Object.keys(english).find((key) => english[key] === first) ?? first
  const child = base === 'kategori' ? categories.find((c) => c.slug === rest)?.id : rest
  return `/${base}${child ? `/${child}` : ''}`
}
