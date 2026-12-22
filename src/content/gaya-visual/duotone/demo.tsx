import type { Controls } from '@/lib/controls'
export default function Duotone({ dark = '#4c1d95', light = '#fdba74', contrast = 1.2, active = true }) {
  return (
    <div style={{ background: light }} className="relative isolate aspect-4/3 w-full max-w-sm overflow-hidden rounded-2xl">
      <svg role="img" aria-label="Gunung dan danau" viewBox="0 0 400 300" style={active ? { filter: `grayscale(1) contrast(${contrast})`, mixBlendMode: 'multiply' } : undefined} className="size-full"><defs><linearGradient id="d-langit" x2="0" y2="1"><stop stopColor="#38bdf8" /><stop offset="1" stopColor="#fef9c3" /></linearGradient></defs><path fill="url(#d-langit)" d="M0 0h400v300H0z" /><circle cx="300" cy="70" r="26" fill="#fff" /><path fill="#64748b" d="M0 190L110 60l80 90 60-50 150 120v80H0z" /><path fill="#f8fafc" d="M110 60l-34 40 22-8 14 14 16-12 16 6z" /><path fill="#166534" d="M0 200q90-30 180 0t220-10v110H0z" /><path fill="#7dd3fc" d="M60 240q140-30 300 4-60 44-160 40T60 240z" /></svg>
      {active && <span aria-hidden style={{ background: dark }} className="absolute inset-0 mix-blend-lighten" />}
    </div>
  )
}

export const controls = {
  active: { type: 'toggle', label: 'Aktif', default: true },
  dark: { type: 'color', label: 'Warna gelap', default: '#4c1d95' },
  light: { type: 'color', label: 'Warna terang', default: '#fdba74' },
  contrast: { type: 'range', label: 'Kontras', min: 0.6, max: 2.5, step: 0.1, default: 1.2, unit: ' x' },
} satisfies Controls
