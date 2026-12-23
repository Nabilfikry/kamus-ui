import type { Controls, Values } from './controls'
import type { Lang } from './lang'
import type { TopicDetail } from './topic'

export const stacks: Record<Lang, string[]> = {
  id: ['React + Tailwind CSS', 'Next.js + Tailwind CSS', 'Vue + Tailwind CSS', 'Svelte + Tailwind CSS', 'HTML, CSS, dan JavaScript'],
  en: ['React + Tailwind CSS', 'Next.js + Tailwind CSS', 'Vue + Tailwind CSS', 'Svelte + Tailwind CSS', 'HTML, CSS, and JavaScript'],
}

const bullets = (items: string[]) => items.map((item) => `- ${item}`).join('\n')

export type PromptDetail = Pick<TopicDetail, 'title' | 'summary' | 'aliases' | 'use' | 'avoid' | 'a11y'>

interface Options {
  lang: Lang
  detail: PromptDetail
  stack: string
  controls?: Controls
  values?: Values
  /** Kode demo sebagai rujukan; kosongkan bila tidak ingin disertakan. */
  code?: string
}

const wording = {
  id: {
    also: 'disebut juga', yes: 'ya', no: 'tidak',
    apply: (names: string, stack: string) => `Terapkan ${names} di proyek saya dengan ${stack}.`,
    meaning: 'Yang dimaksud:',
    context: 'Konteks proyek: [jelaskan halaman, isi, dan penggunanya]',
    settings: 'Pengaturan yang saya inginkan:',
    use: 'Cocok untuk:',
    avoid: 'Beri tahu saya bila penerapannya termasuk yang sebaiknya dihindari:',
    needs: 'Syarat:',
    rules: [
      'Bisa dipakai dengan keyboard, dan fokusnya terlihat.',
      'Hormati prefers-reduced-motion bila ada gerakan.',
      'Rapi di layar 375 px sampai desktop.',
      'Pakai warna, font, dan komponen yang sudah ada di proyek. Jangan menambah paket tanpa menjelaskan alasannya.',
    ],
    code: 'Kode rujukan (React). Ikuti perilakunya, lalu sesuaikan dengan proyek saya:',
    end: 'Baca dulu kode yang terkait sebelum mengubahnya. Setelah selesai, sebutkan file yang berubah dan cara mengujinya.',
  },
  en: {
    also: 'also called', yes: 'yes', no: 'no',
    apply: (names: string, stack: string) => `Add ${names} to my project using ${stack}.`,
    meaning: 'What I mean:',
    context: 'Project context: [describe the page, its content, and who uses it]',
    settings: 'Settings I want:',
    use: 'Good for:',
    avoid: 'Tell me if my use case is one to avoid:',
    needs: 'Requirements:',
    rules: [
      'Works with a keyboard, with visible focus.',
      'Respects prefers-reduced-motion if anything moves.',
      'Looks right from 375 px up to desktop.',
      'Uses the colors, fonts, and components already in the project. Do not add packages without explaining why.',
    ],
    code: 'Reference code (React). Follow its behavior, then adapt it to my project:',
    end: 'Read the related code before changing it. When done, list the files you changed and how to test them.',
  },
}

/** Menyusun prompt siap pakai untuk asisten AI dari isi topik dan nilai playground. */
export function buildPrompt({ lang, detail, stack, controls = {}, values = {}, code }: Options): string {
  const w = wording[lang]
  const names = detail.aliases?.length ? `${detail.title} (${w.also} ${detail.aliases.join(', ')})` : detail.title
  const settings = Object.entries(controls).map(([name, c]) => {
    const value = values[name] ?? c.default
    const text = typeof value === 'boolean' ? (value ? w.yes : w.no) : `${value}${c.type === 'range' ? (c.unit ?? '') : ''}`
    return `${c.label}: ${text}`
  })
  const parts = [
    w.apply(names, stack),
    `${w.meaning} ${detail.summary}`,
    w.context,
    settings.length > 0 && `${w.settings}\n${bullets(settings)}`,
    `${w.use}\n${bullets(detail.use)}`,
    `${w.avoid}\n${bullets(detail.avoid)}`,
    `${w.needs}\n${bullets([...(detail.a11y ?? []), ...w.rules])}`,
    code && `${w.code}\n\`\`\`tsx\n${code.trim()}\n\`\`\``,
    w.end,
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
