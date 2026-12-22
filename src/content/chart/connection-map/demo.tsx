import type { Controls } from '@/lib/controls'
import { useMemo } from 'react'
import { geoContains, geoEquirectangular } from 'd3-geo'
import { motion } from 'motion/react'
import { feature } from 'topojson-client'
import type { Topology } from 'topojson-specification'
import world from 'world-atlas/land-110m.json'

const topology = world as unknown as Topology
const land = feature(topology, topology.objects.land)
const projection = geoEquirectangular().scale(64).translate([200, 112])
const home: [number, number] = [106.8, -6.2]
const goals: { name: string; at: [number, number]; color: number }[] = [{ name: 'Tokyo', at: [139.7, 35.7], color: 4 }, { name: 'London', at: [-0.1, 51.5], color: 3 }, { name: 'Sydney', at: [151.2, -33.9], color: 2 }, { name: 'Nairobi', at: [36.8, -1.3], color: 5 }, { name: 'New York', at: [-74, 40.7], color: 1 }]

export default function ConnectionMap({ duration = 1.6, lift = 0.35 }) {
  const dots = useMemo(() => { const list: [number, number][] = []; for (let lat = 74; lat > -56; lat -= 4.4) for (let lon = -178; lon < 180; lon += 4.4) if (geoContains(land, [lon, lat])) list.push(projection([lon, lat])!); return list }, [])
  const [hx, hy] = projection(home)!
  return (
    <svg viewBox="0 15 400 160" role="img" aria-label={`Rute dari Jakarta ke ${goals.map((g) => g.name).join(', ')}`} className="w-full max-w-lg">
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.25" fill="var(--muted-foreground)" opacity="0.5" />)}
      {goals.map(({ name, at, color }, i) => {
        const [x, y] = projection(at)!, d = `M${hx} ${hy}Q${(hx + x) / 2} ${Math.min(hy, y) - Math.abs(hx - x) * lift} ${x} ${y}`
        return <g key={name}><motion.path key={duration} d={d} fill="none" stroke={`var(--chart-${color})`} strokeWidth="1.6" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration, delay: i * 0.25, ease: 'easeInOut' }} /><circle cx={x} cy={y} r="3" fill={`var(--chart-${color})`} /></g>
      })}
      <circle cx={hx} cy={hy} r="4" className="fill-foreground" />
    </svg>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.2, max: 5, step: 0.2, default: 1.6, unit: ' detik' },
  lift: { type: 'range', label: 'Tinggi lengkung', min: 0, max: 0.7, step: 0.05, default: 0.35 },
} satisfies Controls
