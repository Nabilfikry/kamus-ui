import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { Check, FileSearch, LoaderCircle, Mail, Table2 } from 'lucide-react'

const calls = [
  { name: 'Cari file', detail: '4 file ditemukan', Icon: FileSearch, color: 'text-chart-2' },
  { name: 'Baca tabel', detail: '128 baris', Icon: Table2, color: 'text-chart-3' },
  { name: 'Tulis draf email', detail: 'Menunggu Anda periksa', Icon: Mail, color: 'text-chart-4' },
]

export default function ToolCalls({ seconds = 1.2 }) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (step >= calls.length) return
    const id = setTimeout(() => setStep((s) => s + 1), seconds * 1000)
    return () => clearTimeout(id)
  }, [step, seconds])
  return (
    <div className="w-full max-w-sm text-sm">
      <ul className="space-y-2">
        {calls.map(({ name, detail, Icon, color }, i) => (
          <li key={name} className={`flex items-center gap-3 rounded-xl border bg-card px-3.5 py-3 transition-opacity ${i > step ? 'opacity-40' : ''}`}>
            <Icon className={`size-5 ${color}`} />
            <span className="flex-1 font-medium">{name}<span className="block font-normal text-muted-foreground">{i < step ? detail : i === step ? 'Berjalan' : 'Menunggu'}</span></span>
            {i < step ? <Check className="size-4 text-chart-2" /> : i === step ? <LoaderCircle className="size-4 animate-spin" /> : null}
          </li>
        ))}
      </ul>
      <button onClick={() => setStep(0)} className="mt-3 text-link">Jalankan ulang</button>
    </div>
  )
}

export const controls = {
  seconds: { type: 'range', label: 'Lama per langkah', min: 0.3, max: 4, step: 0.1, default: 1.2, unit: ' detik' },
} satisfies Controls
