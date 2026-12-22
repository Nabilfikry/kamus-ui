import type { Controls } from '@/lib/controls'
export default function LiquidText({ scale = 22, frequency = 0.012, duration = 9 }) {
  return (
    <div className="text-center">
      <svg className="absolute size-0" aria-hidden>
        <filter id="air" x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency={`${frequency} ${frequency * 2.4}`} numOctaves={2} seed={4}><animate attributeName="baseFrequency" dur={`${duration}s`} repeatCount="indefinite" values={`${frequency} ${frequency * 2.4};${frequency * 1.6} ${frequency * 3.4};${frequency} ${frequency * 2.4}`} /></feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale={scale} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <h2 className="bg-linear-to-b from-chart-2 to-chart-1 bg-clip-text text-7xl leading-tight font-black tracking-tight text-transparent [filter:url(#air)] sm:text-8xl">Selam</h2>
    </div>
  )
}

export const controls = {
  scale: { type: 'range', label: 'Kekuatan', min: 0, max: 80, step: 2, default: 22, unit: ' px' },
  frequency: { type: 'range', label: 'Kerapatan riak', min: 0.003, max: 0.05, step: 0.001, default: 0.012 },
  duration: { type: 'range', label: 'Durasi', min: 1, max: 30, step: 1, default: 9, unit: ' detik' },
} satisfies Controls
