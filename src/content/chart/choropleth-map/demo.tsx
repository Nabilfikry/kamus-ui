import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import world from 'world-atlas/countries-110m.json'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const topology = world as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>
const countries = feature(topology, topology.objects.countries).features.filter((c) => c.properties.name !== 'Antarctica')
const path = geoPath(geoNaturalEarth1().fitSize([400, 200], { type: 'FeatureCollection', features: countries }))
const shapes = countries.map((c, i) => ({ name: c.properties.name, d: path(c)!, value: 8 + ((i * 47) % 88) }))

export default function Choropleth({ steps = 5, border = 0.5 }) {
  const [info, setInfo] = useState('Sentuh sebuah negara')
  const level = (v: number) => 14 + (Math.floor((v / 100) * steps) / (steps - 1)) * 86
  return (
    <figure className="w-full max-w-lg">
      <Head title="Minum kopi setiap hari (data rekaan)" info={info} />
      <svg viewBox="0 0 400 200" role="img" aria-label="Peta dunia berwarna menurut persentase">
        {shapes.map(({ name, d, value }) => <path key={name} d={d} onPointerEnter={() => setInfo(`${name}: ${value}%`)} fill={`color-mix(in oklab, var(--chart-5) ${level(value)}%, var(--muted))`} stroke="var(--background)" strokeWidth={border} className="hover:fill-chart-3" />)}
      </svg>
      <figcaption className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">0%<span className="flex">{Array.from({ length: steps }, (_, i) => <span key={i} style={{ background: `color-mix(in oklab, var(--chart-5) ${14 + (i / (steps - 1)) * 86}%, var(--muted))` }} className="h-2.5 w-6" />)}</span>100%</figcaption>
    </figure>
  )
}

export const controls = {
  steps: { type: 'range', label: 'Jumlah tingkat', min: 2, max: 9, step: 1, default: 5 },
  border: { type: 'range', label: 'Tebal batas', min: 0, max: 2, step: 0.1, default: 0.5, unit: ' px' },
} satisfies Controls
