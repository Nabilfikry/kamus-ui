import type { Controls } from '@/lib/controls'
export default function FlatDesign({ shadow = 0, back = '#fde68a' }) {
  return (
    <div style={{ background: back }} className="w-72 rounded-2xl p-6 text-[#1c1917]">
      <svg aria-hidden viewBox="0 0 120 80" className="mb-5"><path fill="#0f766e" d="M10 26h70v36H10z" /><path fill="#14b8a6" d="M80 36h18l12 14v12H80z" /><path fill="#fef3c7" d="M86 41h10l7 9H86z" /><circle cx="32" cy="64" r="9" fill="#1c1917" /><circle cx="90" cy="64" r="9" fill="#1c1917" /><circle cx="32" cy="64" r="4" fill="#fef3c7" /><circle cx="90" cy="64" r="4" fill="#fef3c7" /><path fill="#dc2626" d="M24 34h30v18H24z" /></svg>
      <p className="text-xl font-semibold">Paket di jalan</p><p>Tiba sebelum pukul empat.</p>
      <button style={{ boxShadow: `0 ${shadow}px ${shadow * 1.6}px #0005` }} className="mt-4 w-full rounded-lg bg-[#dc2626] py-3 font-semibold text-white">Lacak kurir</button>
    </div>
  )
}

export const controls = {
  shadow: { type: 'range', label: 'Bayangan tombol', min: 0, max: 14, step: 1, default: 0, unit: ' px' },
  back: { type: 'color', label: 'Warna latar', default: '#fde68a' },
} satisfies Controls
