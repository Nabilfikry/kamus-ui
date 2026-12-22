import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const cities = ['Bandung', 'Banda Aceh', 'Banjarmasin', 'Denpasar', 'Jakarta', 'Jambi', 'Makassar', 'Malang', 'Manado', 'Medan', 'Padang', 'Semarang', 'Surabaya', 'Yogyakarta']

export default function Combobox({ limit = 5 }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const matches = cities.filter((city) => city.toLowerCase().includes(query.toLowerCase())).slice(0, limit)
  const pick = (city?: string) => {
    if (city) setQuery(city)
    setOpen(false)
  }
  return (
    <div className="relative mb-40 w-full max-w-64 text-sm">
      <label htmlFor="kota" className="font-medium">Kota asal</label>
      <input
        id="kota"
        role="combobox"
        aria-expanded={open}
        aria-controls="daftar-kota"
        aria-activedescendant={open && matches[active] ? `kota-${active}` : undefined}
        aria-autocomplete="list"
        autoComplete="off"
        value={query}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true) }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') setActive((i) => Math.min(matches.length - 1, i + 1))
          else if (e.key === 'ArrowUp') setActive((i) => Math.max(0, i - 1))
          else if (e.key === 'Enter') pick(matches[active])
          else if (e.key === 'Escape') setOpen(false)
          else return
          e.preventDefault()
        }}
        className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3 text-base outline-none focus:border-ring focus:ring-2 focus:ring-ring/40"
      />
      {open && (
        <ul id="daftar-kota" role="listbox" aria-label="Kota" className="absolute inset-x-0 top-full z-10 mt-1.5 rounded-xl border bg-popover p-1 shadow-xl">
          {matches.map((city, i) => {
            const at = city.toLowerCase().indexOf(query.toLowerCase())
            return (
              <li key={city} id={`kota-${i}`} role="option" aria-selected={i === active} onPointerDown={(e) => { e.preventDefault(); pick(city) }} onPointerEnter={() => setActive(i)} className={`cursor-pointer rounded-lg px-3 py-1.5 ${i === active ? 'bg-accent' : ''}`}>
                {city.slice(0, at)}<b className="text-chart-3">{city.slice(at, at + query.length)}</b>{city.slice(at + query.length)}
              </li>
            )
          })}
          {!matches.length && <li className="px-3 py-2 text-muted-foreground">Kota tidak ditemukan</li>}
        </ul>
      )}
    </div>
  )
}

export const controls = {
  limit: { type: 'range', label: 'Jumlah hasil', min: 2, max: 8, step: 1, default: 5 },
} satisfies Controls
