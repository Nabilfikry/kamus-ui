import type { Controls } from '@/lib/controls'
const scene = `radial-gradient(circle at 72% 22%, #fde047 0 9%, transparent 10%),
  radial-gradient(ellipse 60% 45% at 20% 100%, #14532d 0 70%, transparent 71%), radial-gradient(ellipse 70% 55% at 75% 105%, #166534 0 70%, transparent 71%),
  radial-gradient(ellipse 80% 65% at 40% 110%, #15803d 0 70%, transparent 71%), linear-gradient(#f97316, #fb7185 45%, #fbbf24 75%)`

export default function ImageText({ zoom = 130, duration = 12 }) {
  return (
    <h2 style={{ backgroundImage: scene, backgroundSize: `${zoom}% ${zoom}%`, animation: `jelajah ${duration}s ease-in-out infinite alternate` }} className="bg-clip-text text-center text-[5.5rem] leading-[0.9] font-black tracking-tighter text-transparent motion-reduce:[animation:none]! sm:text-9xl">
      <style>{'@keyframes jelajah { from { background-position: 0 0 } to { background-position: 100% 100% } }'}</style>
      BUKIT<br />SENJA
    </h2>
  )
}

export const controls = {
  zoom: { type: 'range', label: 'Perbesaran', min: 100, max: 300, step: 10, default: 130, unit: ' %' },
  duration: { type: 'range', label: 'Durasi', min: 2, max: 30, step: 1, default: 12, unit: ' detik' },
} satisfies Controls
