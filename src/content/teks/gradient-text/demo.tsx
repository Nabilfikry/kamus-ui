import type { Controls } from '@/lib/controls'
export default function GradientText({ duration = 6, angle = 90 }) {
  const colors = ['--chart-3', '--chart-4', '--chart-5', '--chart-3'].map((c) => `var(${c})`).join(', ')
  return (
    <h2 className="text-center text-5xl leading-tight font-semibold tracking-tight">
      <style>{'@keyframes flow { to { background-position: 300% 0 } }'}</style>
      Musim panas <br />
      <span style={{ backgroundImage: `linear-gradient(${angle}deg, ${colors})`, animation: `flow ${duration}s linear infinite` }} className="bg-[length:300%_100%] bg-clip-text pb-1 text-transparent motion-reduce:[animation:none]!">sudah tiba</span>
    </h2>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 1, max: 20, step: 1, default: 6, unit: ' detik' },
  angle: { type: 'range', label: 'Sudut', min: 0, max: 180, step: 15, default: 90, unit: ' derajat' },
} satisfies Controls
