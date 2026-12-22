import type { Controls } from '@/lib/controls'

export default function SkeletonDemo({ loading = true, speed = 1.6 }) {
  const bone = 'skeleton rounded-md bg-muted'
  return (
    <div aria-busy={loading} className="w-full max-w-xs rounded-2xl border bg-card p-4">
      <style>{`
        .skeleton { position: relative; overflow: hidden }
        .skeleton::after {
          content: ''; position: absolute; inset: 0; translate: -100%;
          background: linear-gradient(90deg, transparent, color-mix(in srgb, currentColor 12%, transparent), transparent);
          animation: shimmer ${speed}s infinite;
        }
        @keyframes shimmer { to { translate: 100% } }
      `}</style>
      {loading ? (
        <div aria-hidden>
          <div className={`h-28 ${bone}`} />
          <div className="mt-4 flex items-center gap-3">
            <div className={`size-10 rounded-full! ${bone}`} />
            <div className="h-10 flex-1 space-y-2 py-1">
              <div className={`h-3 w-3/4 ${bone}`} />
              <div className={`h-3 w-1/2 ${bone}`} />
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="grid h-28 place-items-center rounded-md bg-[#a16207] text-2xl font-semibold text-white">Gayo</div>
          <div className="mt-4 flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-full bg-accent text-sm font-medium">KG</div>
            <div className="h-10 text-sm">
              <p className="font-medium">Kopi Gayo 250 g</p>
              <p className="text-muted-foreground">Sangrai sedang</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export const controls = {
  loading: { type: 'toggle', label: 'Sedang memuat', default: true },
  speed: { type: 'range', label: 'Lama satu kilau', min: 0.6, max: 4, step: 0.2, default: 1.6, unit: ' s' },
} satisfies Controls
