import type { Controls } from '@/lib/controls'
export default function Cinematic({ bars = 11, duration = 16, grade = '#0e7490' }) {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      <style>{'@keyframes dolly { from { scale: 1.02 } to { scale: 1.22; translate: -2% 2% } } @keyframes judul { from { opacity: 0; letter-spacing: .5em } }'}</style>
      <svg aria-hidden viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" style={{ animation: `dolly ${duration}s ease-in-out infinite alternate` }} className="absolute inset-0 size-full">
        <defs><linearGradient id="langit" x2="0" y2="1"><stop stopColor={grade} /><stop offset="0.62" stopColor="#fdba74" /><stop offset="0.7" stopColor="#7c2d12" /></linearGradient></defs>
        <path fill="url(#langit)" d="M0 0h400v240H0z" /><circle cx="316" cy="128" r="20" fill="#fff7ed" /><path fill="#431407" d="M0 160q80-36 150-10t130-14 120 8v96H0z" /><path fill="#1c0a04" d="M0 190q120-30 220-8t180-16v74H0z" /><path d="M150 187v-13M150 174a3 3 0 100-6 3 3 0 000 6M150 178l-5 5M150 178l5 4M150 187l-3 9M150 187l4 9" stroke="#0a0402" strokeWidth="2.6" fill="none" />
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(transparent_45%,#000a)]" />
      <div className="absolute inset-0 grid place-items-center pb-[26%] text-center"><h1 style={{ animation: 'judul 2.4s cubic-bezier(.2,.7,.2,1)' }} className="text-[clamp(1.5rem,8cqw,4rem)] font-light tracking-[0.22em]">Padang Sunyi</h1></div>
      <span aria-hidden style={{ height: `${bars}%` }} className="absolute inset-x-0 top-0 bg-black" /><span aria-hidden style={{ height: `${bars}%` }} className="absolute inset-x-0 bottom-0 bg-black" />
    </section>
  )
}

export const controls = {
  bars: { type: 'range', label: 'Bar hitam', min: 0, max: 24, step: 1, default: 11, unit: '%' },
  duration: { type: 'range', label: 'Gerak kamera', min: 4, max: 40, step: 1, default: 16, unit: ' detik' },
  grade: { type: 'color', label: 'Warna langit', default: '#0e7490' },
} satisfies Controls
