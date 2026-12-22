import type { Controls } from '@/lib/controls'
import { Fragment, useState } from 'react'

const path = ['Beranda', 'Rumah', 'Dapur', 'Peralatan minum', 'Mug tanah liat']

export default function Breadcrumb({ separator = '/', collapse = true }) {
  const [open, setOpen] = useState(false)
  const short = collapse && !open
  return (
    <nav aria-label="Jejak" className="text-sm">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {path.map((name, i) => {
          const last = i === path.length - 1
          if (short && i > 1 && i < path.length - 2) return null
          return (
            <Fragment key={name}>
              {i > 0 && <li aria-hidden className="text-chart-3">{separator}</li>}
              {short && i === 1 ? (
                <li><button aria-label="Tampilkan semua tingkat" onClick={() => setOpen(true)} className="rounded px-1.5 hover:bg-muted">…</button></li>
              ) : (
                <li>{last ? <span aria-current="page" className="font-medium">{name}</span> : <a href={`#${name}`} onClick={(e) => e.preventDefault()} className="text-muted-foreground hover:text-foreground hover:underline">{name}</a>}</li>
              )}
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}

export const controls = {
  separator: { type: 'select', label: 'Pemisah', options: ['/', '›', '·', '→'], default: '/' },
  collapse: { type: 'toggle', label: 'Ringkas tengah', default: true },
} satisfies Controls
