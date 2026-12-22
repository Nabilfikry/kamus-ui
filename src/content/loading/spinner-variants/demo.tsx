import type { Controls } from '@/lib/controls'
export default function LoaderVariants({ duration = 1.1, size = 48 }) {
  const wave = (i: number, name: string) => ({ animation: `${name} ${duration}s ease-in-out ${(i - 3) * 0.13}s infinite` })
  const loaders = [
    ['Cincin', <span style={{ animation: `putar ${duration}s linear infinite` }} className="size-full rounded-full border-[5px] border-muted border-t-chart-1" />],
    ['Titik', [0, 1, 2].map((i) => <span key={i} style={wave(i, 'lompat')} className="size-1/4 rounded-full bg-chart-3" />)],
    ['Batang', [0, 1, 2, 3].map((i) => <span key={i} style={wave(i, 'tarik')} className="h-full w-[14%] rounded-full bg-chart-2" />)],
    ['Denyut', <span style={{ animation: `denyut ${duration * 1.3}s ease-out infinite` }} className="size-full rounded-full bg-chart-4" />],
    ['Kotak', <span style={{ animation: `lipat ${duration * 1.6}s ease-in-out infinite` }} className="size-3/5 rounded-md bg-chart-5" />],
    ['Kisi', <span className="grid size-full grid-cols-3 gap-[8%]">{Array.from({ length: 9 }, (_, i) => <span key={i} style={wave((i % 3) + Math.floor(i / 3), 'redup')} className="rounded-sm bg-chart-6" />)}</span>],
  ] as const
  return (
    <ul className="grid grid-cols-3 gap-x-10 gap-y-7 text-center text-sm text-muted-foreground">
      <style>{'@keyframes putar { to { rotate: 360deg } } @keyframes lompat { 50% { translate: 0 -120% } } @keyframes tarik { 0%, 100% { scale: 1 .35 } 50% { scale: 1 1 } } @keyframes denyut { from { scale: .2; opacity: 1 } to { scale: 1; opacity: 0 } } @keyframes lipat { 50% { rotate: x 180deg } 100% { rotate: 180deg } } @keyframes redup { 50% { opacity: .15; scale: .7 } }'}</style>
      {loaders.map(([name, shape]) => <li key={name}><span role="img" aria-label={`Pemuat bentuk ${name.toLowerCase()}`} style={{ width: size, height: size }} className="mx-auto mb-3 flex items-center justify-center gap-[8%]">{shape}</span>{name}</li>)}
    </ul>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.4, max: 4, step: 0.1, default: 1.1, unit: ' detik' },
  size: { type: 'range', label: 'Ukuran', min: 24, max: 80, step: 4, default: 48, unit: ' px' },
} satisfies Controls
