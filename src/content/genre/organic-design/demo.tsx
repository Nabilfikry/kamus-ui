import type { Controls } from '@/lib/controls'
export default function OrganicDesign({ curve = 60, tone = 'tanah' }) {
  const [back, one, two, three, ink] = { tanah: ['#fef3c7', '#d97706', '#9a3412', '#4d7c0f', '#422006'], laut: ['#ecfeff', '#22d3ee', '#0e7490', '#fb7185', '#083344'], bunga: ['#fff1f2', '#f9a8d4', '#be185d', '#fbbf24', '#4c0519'] }[tone]!
  const c = curve
  return (
    <section style={{ background: back, color: ink }} className="relative overflow-hidden p-8">
      <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full"><path fill={one} d={`M400 0H${260 - c * 0.3}Q${250 - c} ${60 + c * 0.6} ${300 - c * 0.2} 120T400 ${190 + c * 0.2}Z`} /><path fill={three} d={`M0 300V${220 - c * 0.2}Q80 ${220 - c} 170 ${240}T400 ${230 + c * 0.2}V300Z`} /><path fill={two} d={`M180 300Q${220 - c * 0.3} ${270 - c * 0.7} 290 ${262 - c * 0.2}T400 ${250 - c * 0.4}V300Z`} /><path d={`M320 220Q${318 - c * 0.4} 150 340 80M330 150Q${300 - c * 0.3} 130 ${296 - c * 0.2} 100Q322 106 330 150M333 120Q${356 + c * 0.2} 104 366 78Q338 86 333 120`} fill={ink} stroke={ink} strokeWidth="3" /></svg>
      <h1 className="relative max-w-[9ch] text-4xl font-semibold tracking-tight sm:text-5xl">Madu dari hutan yang dibiarkan</h1>
      <a href="#madu" style={{ background: ink, color: back }} className="relative mt-6 inline-block rounded-[2rem_1rem_2rem_1.2rem] px-6 py-3 font-semibold">Kenali lebahnya</a>
    </section>
  )
}

export const controls = {
  curve: { type: 'range', label: 'Lengkungan', min: 0, max: 120, step: 5, default: 60 },
  tone: { type: 'select', label: 'Warna', options: ['tanah', 'laut', 'bunga'], default: 'tanah' },
} satisfies Controls
