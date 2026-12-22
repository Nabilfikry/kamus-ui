import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { geoEquirectangular, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Topology } from 'topojson-specification'
import world from 'world-atlas/land-110m.json'

/** Judul dan keterangan yang berubah saat sebuah bentuk disentuh kursor atau difokus. */
const Head = ({ title, info }: { title: string; info: string }) => (
  <div className="mb-3 text-sm"><p className="font-medium">{title}</p><p aria-live="polite" className="text-muted-foreground">{info}</p></div>
)
const hit = (show: () => void) => ({ tabIndex: 0, onPointerEnter: show, onFocus: show })
const topology = world as unknown as Topology
const projection = geoEquirectangular().center([118, -2.2]).scale(485).translate([200, 95])
const land = geoPath(projection)(feature(topology, topology.objects.land))!
const cities = [['Jakarta', 106.8, -6.2, 96], ['Medan', 98.7, 3.6, 34], ['Surabaya', 112.7, -7.3, 52], ['Makassar', 119.4, -5.1, 28], ['Balikpapan', 116.8, -1.2, 16], ['Jayapura', 140.7, -2.5, 9], ['Denpasar', 115.2, -8.7, 22]] as const

export default function BubbleMap({ scale = 2.2, pulse = true }) {
  const [active, setActive] = useState(0)
  return (
    <figure className="w-full max-w-lg">
      <Head title={cities[active][0]} info={`${cities[active][3]} ribu pengiriman`} />
      <svg viewBox="0 0 400 190" role="group" aria-label="Pengiriman tujuh kota" className="rounded-xl bg-card">
        <path d={land} fill="var(--muted)" stroke="var(--input)" strokeWidth="0.6" />
        {cities.map(([name, lon, lat, n], i) => { const [x, y] = projection([lon, lat])!; return (
          <g key={name} aria-label={`${name} ${n} ribu`} {...hit(() => setActive(i))} transform={`translate(${x} ${y})`} className="outline-none">
            <circle r={Math.max(9, Math.sqrt(n) * scale)} fill="var(--chart-3)" fillOpacity={i === active ? 0.95 : 0.55} stroke="var(--chart-3)" strokeWidth="1.5" />
            {pulse && i === active && <circle r={Math.sqrt(n) * scale} fill="none" stroke="var(--chart-3)" className="animate-ping [transform-box:fill-box] [transform-origin:center]" />}
          </g>
        ) })}
      </svg>
    </figure>
  )
}

export const controls = {
  scale: { type: 'range', label: 'Skala lingkaran', min: 1, max: 4, step: 0.1, default: 2.2 },
  pulse: { type: 'toggle', label: 'Denyut', default: true },
} satisfies Controls
