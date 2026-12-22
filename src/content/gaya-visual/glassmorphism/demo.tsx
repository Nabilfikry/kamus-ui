import type { Controls } from '@/lib/controls'

export default function Glassmorphism({ blur = 14, opacity = 35, tint = '#3b0764' }) {
  return (
    <div className="relative grid h-60 w-full max-w-xs place-items-center overflow-hidden rounded-3xl bg-[#3b0764]">
      <div className="absolute -top-6 -left-6 size-36 rounded-full bg-[#fb923c]" />
      <div className="absolute right-2 bottom-0 size-28 rounded-full bg-[#db2777]" />
      <div className="absolute top-8 right-10 h-32 w-5 rotate-30 rounded-full bg-white" />
      <div
        className="relative w-56 rounded-2xl border border-white/25 p-5 text-white"
        style={{
          backdropFilter: `blur(${blur}px)`,
          background: `color-mix(in srgb, ${tint} ${opacity}%, transparent)`,
        }}
      >
        <p className="text-sm">Jakarta</p>
        <p className="mt-1 text-4xl font-semibold tracking-tight">29°</p>
        <p className="mt-3 text-sm">Berawan sampai sore</p>
      </div>
    </div>
  )
}

export const controls = {
  blur: { type: 'range', label: 'Blur', min: 0, max: 40, step: 1, default: 14, unit: ' px' },
  opacity: { type: 'range', label: 'Kepekatan', min: 0, max: 100, step: 5, default: 35, unit: '%' },
  tint: { type: 'color', label: 'Warna kaca', default: '#3b0764' },
} satisfies Controls
