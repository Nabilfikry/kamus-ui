import type { Controls } from '@/lib/controls'
import { useState } from 'react'

const hero = ['...g..g....', '...gg.gg...', '..ggggggg..', '.ggggggggg.', '.gwwgggwwg.', '.gwkgggwkg.', 'ggggggggggg', 'gpgggkgggpg', 'gggkkkkkggg', 'dgggggggggd', '.dgggggggd.', '..dd...dd..']
const ink: Record<string, string> = { g: '#a855f7', w: '#ffffff', k: '#1c1917', p: '#f9a8d4', d: '#6b21a8' }

export default function PixelArt({ pixel = 4, sky = '#7dd3fc' }) {
  const [coins, setCoins] = useState(7), p = pixel
  const frame = (c: string) => `${-p}px 0 ${c}, ${p}px 0 ${c}, 0 ${-p}px ${c}, 0 ${p}px ${c}`
  return (
    <div style={{ background: sky }} className="grid w-72 justify-items-center gap-6 p-8 font-mono font-bold text-[#1c1917]">
      <p>KOIN x {String(coins).padStart(2, '0')}</p>
      <svg role="img" aria-label="Makhluk kecil berwarna ungu" viewBox="0 0 11 12" shapeRendering="crispEdges" className="h-40">{hero.flatMap((row, y) => [...row].map((c, x) => c !== '.' && <path key={`${x}-${y}`} d={`M${x} ${y}h1v1h-1z`} fill={ink[c]} />))}</svg>
      <button onClick={() => setCoins(coins + 1)} style={{ boxShadow: `${frame('#1c1917')}, inset ${-p}px ${-p}px #b45309` }} className="bg-[#facc15] px-6 py-3 active:translate-y-1">LOMPAT</button>
    </div>
  )
}

export const controls = {
  pixel: { type: 'range', label: 'Tebal piksel', min: 2, max: 8, step: 1, default: 4, unit: ' px' },
  sky: { type: 'color', label: 'Warna langit', default: '#7dd3fc' },
} satisfies Controls
