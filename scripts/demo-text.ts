import { parseSync } from 'rolldown/utils'

export type Piece = { start: number; end: number; text: string; kind: 'string' | 'jsx' | 'template' | 'key' | 'comment' }

/** Semua potongan teks di sebuah demo: string, isi JSX, template, kunci objek, dan komentar. */
export function piecesOf(code: string): Piece[] {
  const { program, comments, errors } = parseSync('demo.tsx', code) as any
  if (errors.length) throw new Error(errors[0].message)
  const pieces: Piece[] = comments.map((c: any) => ({ start: c.start, end: c.end, text: c.value.trim(), kind: 'comment' }))
  const visit = (node: any, parent?: any) => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) return node.forEach((child) => visit(child, parent))
    if (node.type === 'ImportDeclaration') return
    if (node.type === 'JSXText' && node.value.trim()) {
      const lead = node.value.length - node.value.trimStart().length
      const text = node.value.trim()
      pieces.push({ start: node.start + lead, end: node.start + lead + text.length, text: text.replace(/\s*\n\s*/g, ' '), kind: 'jsx' })
    } else if (node.type === 'Literal' && typeof node.value === 'string') pieces.push({ start: node.start, end: node.end, text: node.value, kind: 'string' })
    else if (node.type === 'TemplateElement' && node.value.cooked.trim()) {
      // Rentang simpul ikut memuat pembatas seperti backtick dan ${, jadi dicari letak teksnya saja.
      const start = code.indexOf(node.value.raw, node.start)
      pieces.push({ start, end: start + node.value.raw.length, text: node.value.cooked, kind: 'template' })
    } else if (node.type === 'Identifier' && ((parent?.type === 'Property' && parent.key === node && !parent.computed && !parent.shorthand) || (parent?.type === 'MemberExpression' && parent.property === node && !parent.computed)))
      pieces.push({ start: node.start, end: node.end, text: node.name, kind: 'key' })
    for (const key in node) if (key !== 'parent') visit(node[key], node)
  }
  visit(program)
  return pieces
}
