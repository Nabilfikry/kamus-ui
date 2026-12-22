import type { Controls } from '@/lib/controls'
export default function Luxury({ space = 0.16, metal = '#b08d57', dark = true }) {
  return (
    <section style={{ background: dark ? '#14100c' : '#f7f3ec', color: dark ? '#f5efe4' : '#2a2118' }} className="grid grid-rows-[auto_1fr_auto] overflow-hidden p-7 font-[Georgia,serif]">
      <p style={{ letterSpacing: `${space}em` }} className="text-center text-xl">Arunika</p>
      <svg role="img" aria-label="Cincin dengan satu batu" viewBox="0 0 200 200" className="m-auto h-full max-h-80 min-h-0 overflow-visible"><defs><linearGradient id="logam" x2="1" y2="1"><stop stopColor={metal} /><stop offset="0.4" stopColor="#fff7e0" /><stop offset="0.6" stopColor={metal} /><stop offset="1" stopColor="#4a3515" /></linearGradient></defs><ellipse cx="100" cy="122" rx="56" ry="58" fill="none" stroke="url(#logam)" strokeWidth="9" /><path d="M78 40H122L136 54L100 84L64 54Z" fill="#fef9f0" /><path d="M78 40L88 54H64ZM122 40L112 54H136ZM88 54H112L100 84Z" fill={metal} opacity="0.45" /><path d="M64 54H136M88 54L100 84L112 54L100 40Z" fill="none" stroke={metal} strokeWidth="1" /></svg>
      <div className="flex items-end justify-between gap-6"><h1 className="text-2xl font-normal sm:text-3xl">Satu batu, tujuh bulan</h1><a href="#lihat" style={{ borderColor: metal }} className="border-b pb-1">Buat janji temu</a></div>
    </section>
  )
}

export const controls = {
  space: { type: 'range', label: 'Jarak huruf', min: 0, max: 0.6, step: 0.02, default: 0.16, unit: ' em' },
  metal: { type: 'color', label: 'Warna logam', default: '#b08d57' },
  dark: { type: 'toggle', label: 'Gelap', default: true },
} satisfies Controls
