import type { Controls } from '@/lib/controls'
export default function ThinkingIndicator({ text = 'Membaca 3 dokumen', duration = 2, style = 'kilau' }) {
  return (
    <div role="status" className="flex items-center gap-3 text-lg font-medium">
      <style>{`@keyframes kilau{from{background-position:100% 0}to{background-position:-100% 0}}@keyframes loncat{0%,60%,100%{transform:none}30%{transform:translateY(-7px)}}`}</style>
      {style === 'titik' ? (
        <span aria-hidden className="flex gap-1.5">{['bg-chart-4', 'bg-chart-3', 'bg-chart-2'].map((color, i) => <span key={color} style={{ animation: `loncat ${duration}s ${i * 0.12}s infinite` }} className={`size-2.5 rounded-full ${color}`} />)}</span>
      ) : null}
      <span style={style === 'kilau' ? { backgroundImage: 'linear-gradient(100deg,var(--muted-foreground) 40%,var(--foreground) 50%,var(--muted-foreground) 60%)', backgroundSize: '200% 100%', backgroundClip: 'text', color: 'transparent', animation: `kilau ${duration}s linear infinite` } : undefined}>{text}</span>
    </div>
  )
}

export const controls = {
  text: { type: 'select', label: 'Teks', options: ['Membaca 3 dokumen', 'Mencari di web', 'Menyusun jawaban'], default: 'Membaca 3 dokumen' },
  duration: { type: 'range', label: 'Durasi', min: 0.5, max: 5, step: 0.25, default: 2, unit: ' detik' },
  style: { type: 'select', label: 'Bentuk', options: ['kilau', 'titik'], default: 'kilau' },
} satisfies Controls
