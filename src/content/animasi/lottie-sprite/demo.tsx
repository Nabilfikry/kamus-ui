import type { Controls } from '@/lib/controls'
const frames = [
  ['..aaaa..', '.aawwaa.', '.aawbaa.', 'aaaaaaaa', 'aaaaaaaa', '.aaaaaa.', '..o..o..', '.oo..oo.'],
  ['........', '..aaaa..', '.aawwaa.', '.aawbaa.', 'aaaaaaaa', 'aaaaaaaa', '.aaaaaa.', '.oo..oo.'],
  ['..aaaa..', '.aawwaa.', 'aaawbaaa', 'aaaaaaaa', '.aaaaaa.', '..aaaa..', '..o..o..', '..o..o..'],
  ['.aaaaaa.', 'aaawwaaa', '.aawbaa.', '.aaaaaa.', '..aaaa..', '..o..o..', '..o..o..', '........'],
]
const ink: Record<string, string> = { a: 'var(--chart-6)', w: 'white', b: 'black', o: 'var(--chart-3)' }

export default function SpriteAnimation({ fps = 7, size = 200, play = true }) {
  return (
    <div role="img" aria-label="Makhluk kecil melompat" style={{ width: size, height: size }} className="overflow-hidden">
      <style>{'@keyframes lembar { to { translate: -100% 0 } }'}</style>
      <svg viewBox={`0 0 ${frames.length * 8} 8`} shapeRendering="crispEdges" style={{ height: size, width: size * frames.length, animation: `lembar ${frames.length / fps}s steps(${frames.length}) infinite`, animationPlayState: play ? 'running' : 'paused' }}>
        {frames.flatMap((rows, f) => rows.flatMap((row, y) => [...row].map((c, x) => c !== '.' && <rect key={`${f}-${x}-${y}`} x={f * 8 + x} y={y} width="1.02" height="1.02" fill={ink[c]} />)))}
      </svg>
    </div>
  )
}

export const controls = {
  fps: { type: 'range', label: 'Gambar per detik', min: 1, max: 24, step: 1, default: 7 },
  size: { type: 'range', label: 'Ukuran', min: 64, max: 280, step: 8, default: 200, unit: ' px' },
  play: { type: 'toggle', label: 'Berjalan', default: true },
} satisfies Controls
