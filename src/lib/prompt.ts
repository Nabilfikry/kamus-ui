import type { Controls, Values } from './controls'
import type { TopicDetail } from './topic'

export const stacks = ['React + Tailwind CSS', 'Next.js + Tailwind CSS', 'Vue + Tailwind CSS', 'Svelte + Tailwind CSS', 'HTML, CSS, dan JavaScript'] as const
export type Stack = (typeof stacks)[number]

const bullets = (items: string[]) => items.map((item) => `- ${item}`).join('\n')

interface Options {
  detail: TopicDetail
  stack: Stack
  controls?: Controls
  values?: Values
  /** Kode demo sebagai rujukan; kosongkan bila tidak ingin disertakan. */
  code?: string
}

/** Menyusun prompt siap pakai untuk asisten AI dari isi topik dan nilai playground. */
export function buildPrompt({ detail, stack, controls = {}, values = {}, code }: Options): string {
  const names = detail.aliases?.length ? `${detail.title} (disebut juga ${detail.aliases.join(', ')})` : detail.title
  const settings = Object.entries(controls).map(([name, c]) => {
    const value = values[name] ?? c.default
    const text = typeof value === 'boolean' ? (value ? 'ya' : 'tidak') : `${value}${c.type === 'range' ? (c.unit ?? '') : ''}`
    return `${c.label}: ${text}`
  })
  const parts = [
    `Terapkan ${names} di proyek saya dengan ${stack}.`,
    `Yang dimaksud: ${detail.summary}`,
    `Konteks proyek: [jelaskan halaman, isi, dan penggunanya]`,
    settings.length > 0 && `Pengaturan yang saya inginkan:\n${bullets(settings)}`,
    `Cocok untuk:\n${bullets(detail.use)}`,
    `Beri tahu saya bila penerapannya termasuk yang sebaiknya dihindari:\n${bullets(detail.avoid)}`,
    `Syarat:\n${bullets([
      ...(detail.a11y ?? []),
      'Bisa dipakai dengan keyboard, dan fokusnya terlihat.',
      'Hormati prefers-reduced-motion bila ada gerakan.',
      'Rapi di layar 375 px sampai desktop.',
      'Pakai warna, font, dan komponen yang sudah ada di proyek. Jangan menambah paket tanpa menjelaskan alasannya.',
    ])}`,
    code && `Kode rujukan (React). Ikuti perilakunya, lalu sesuaikan dengan proyek saya:\n\`\`\`tsx\n${code.trim()}\n\`\`\``,
    'Baca dulu kode yang terkait sebelum mengubahnya. Setelah selesai, sebutkan file yang berubah dan cara mengujinya.',
  ]
  return parts.filter(Boolean).join('\n\n') + '\n'
}

export interface PromptTemplate {
  title: string
  description: string
  group: string
  /** Bagian yang diisi pengguna ditulis {{seperti ini}}. */
  text: string
}

export const blanksOf = (text: string) => [...new Set([...text.matchAll(/\{\{(.+?)\}\}/g)].map((m) => m[1]))]
export const fillPrompt = (text: string, values: Record<string, string>) =>
  text.replace(/\{\{(.+?)\}\}/g, (_, name: string) => values[name]?.trim() || `[${name}]`)
