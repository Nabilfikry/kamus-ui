import type { Controls } from '@/lib/controls'
export default function Shimmer({ duration = 1.6, contrast = 14 }) {
  const bone = { backgroundImage: `linear-gradient(100deg, var(--muted) 35%, color-mix(in oklab, var(--foreground) ${contrast}%, var(--muted)) 50%, var(--muted) 65%)`, animation: `sapu ${duration}s linear infinite` }
  const base = 'bg-[length:220vw_100%] bg-fixed motion-reduce:[animation:none]!'
  return (
    <div aria-busy="true" className="w-full max-w-xs space-y-6">
      <style>{'@keyframes sapu { from { background-position: 160vw 0 } to { background-position: -60vw 0 } }'}</style>
      <p className="sr-only">Memuat daftar</p>
      {[0, 1, 2].map((i) => <div key={i} aria-hidden className="flex items-center gap-4"><span style={bone} className={`size-14 shrink-0 rounded-full ${base}`} /><span className="flex-1 space-y-2.5"><span style={{ ...bone, width: `${85 - i * 12}%` }} className={`block h-4 rounded ${base}`} /><span style={{ ...bone, width: `${50 + i * 9}%` }} className={`block h-3.5 rounded ${base}`} /></span></div>)}
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.6, max: 5, step: 0.1, default: 1.6, unit: ' detik' },
  contrast: { type: 'range', label: 'Terang kilau', min: 2, max: 50, step: 2, default: 14, unit: ' %' },
} satisfies Controls
