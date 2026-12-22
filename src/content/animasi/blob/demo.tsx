import type { Controls } from '@/lib/controls'
export default function Blob({ duration = 8, size = 220, color = '#10b981' }) {
  return (
    <div style={{ width: size, height: size, background: `radial-gradient(circle at 30% 25%, color-mix(in oklab, ${color} 55%, white), ${color} 55%, color-mix(in oklab, ${color} 65%, black))`, animation: `gumpal ${duration}s ease-in-out infinite` }} className="motion-reduce:[animation:none]!">
      <style>{`@keyframes gumpal { 0%, 100% { border-radius: 62% 38% 34% 66% / 58% 32% 68% 42% } 25% { border-radius: 40% 60% 62% 38% / 40% 62% 38% 60%; rotate: 12deg }
        50% { border-radius: 70% 30% 48% 52% / 34% 58% 42% 66%; scale: 1.05 } 75% { border-radius: 36% 64% 58% 42% / 64% 40% 60% 36%; rotate: -10deg } }`}</style>
    </div>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 1, max: 20, step: 1, default: 8, unit: ' detik' },
  size: { type: 'range', label: 'Ukuran', min: 100, max: 300, step: 10, default: 220, unit: ' px' },
  color: { type: 'color', label: 'Warna', default: '#10b981' },
} satisfies Controls
