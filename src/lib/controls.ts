export type Value = number | string | boolean
export type Values = Record<string, any>

export type Control =
  | { type: 'range'; label: string; min: number; max: number; step: number; default: number; unit?: string }
  | { type: 'select'; label: string; options: string[]; default: string }
  | { type: 'toggle'; label: string; default: boolean }
  | { type: 'color'; label: string; default: string }

export type Controls = Record<string, Control>

export const defaultsOf = (controls: Controls = {}): Values =>
  Object.fromEntries(Object.entries(controls).map(([name, c]) => [name, c.default]))

/** Membaca nilai dari query string. Nilai yang tidak sah kembali ke default. */
export function readValues(controls: Controls, params: URLSearchParams): Values {
  return Object.fromEntries(
    Object.entries(controls).map(([name, c]) => {
      const raw = params.get(name)
      return [name, raw === null ? c.default : parseValue(c, raw)]
    }),
  )
}

function parseValue(c: Control, raw: string): Value {
  switch (c.type) {
    case 'range': {
      const n = Number(raw)
      return raw.trim() !== '' && Number.isFinite(n) ? Math.min(c.max, Math.max(c.min, n)) : c.default
    }
    case 'select':
      return c.options.includes(raw) ? raw : c.default
    case 'toggle':
      return raw === 'true' ? true : raw === 'false' ? false : c.default
    case 'color':
      return /^#[0-9a-f]{6}$/i.test(raw) ? raw : c.default
  }
}

const CONTROLS_BLOCK = /\n*export const controls\b[\s\S]*$/
const TYPE_IMPORT = /^import type \{ Controls \} from '@\/lib\/controls'\n/m

/**
 * Mengubah isi demo.tsx menjadi kode siap salin: blok `controls` (selalu paling bawah)
 * dibuang, lalu nilai default props diganti dengan nilai yang sedang dipilih.
 */
export function toSnippet(source: string, values: Values = {}): string {
  let code = source.replace(/\r\n/g, '\n').replace(CONTROLS_BLOCK, '').replace(TYPE_IMPORT, '')
  for (const [name, value] of Object.entries(values)) {
    const literal = typeof value === 'string' ? `'${value}'` : String(value)
    code = code.replace(
      new RegExp(`(\\b${name} = )('[^']*'|-?[\\d.]+|true|false)`),
      (_, prefix: string) => prefix + literal,
    )
  }
  return code.trim() + '\n'
}

/** Paket npm yang perlu dipasang, diambil dari baris import di kode. */
export function packagesOf(code: string): string[] {
  const names = [...code.matchAll(/from '([^'.@][^']*|@[^'/][^']*)'/g)].map(([, path]) =>
    path.split('/').slice(0, path.startsWith('@') ? 2 : 1).join('/'),
  )
  return [...new Set(names)].filter((n) => n !== 'react')
}
