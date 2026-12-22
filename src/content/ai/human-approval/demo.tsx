import type { Controls } from '@/lib/controls'
import { useState } from 'react'

export default function ApprovalCard({ count = 24 }) {
  const [answer, setAnswer] = useState<string | null>(null)
  return (
    <section aria-label="Persetujuan tindakan" className="w-full max-w-sm rounded-2xl border border-chart-3/60 bg-chart-3/10 p-5 text-sm">
      <h3 className="text-base font-semibold">Kirim undangan ke {count} orang?</h3>
      <p className="mt-1 text-muted-foreground">Email tidak bisa ditarik setelah terkirim.</p>
      <blockquote className="my-4 rounded-xl bg-background p-3.5 leading-6">Halo, kami mengundang Anda ke pembukaan kedai pada Sabtu, 16 Januari pukul 10.00.</blockquote>
      <div aria-live="polite" className="flex h-10 items-center gap-2">
        {answer ? <><span className="font-medium">{answer}</span><button onClick={() => setAnswer(null)} className="ml-auto text-link">Ulangi</button></> : (
          <>
            <button onClick={() => setAnswer(`${count} undangan dikirim (contoh)`)} className="h-10 rounded-full bg-foreground px-4 font-medium text-background">Kirim {count} email</button>
            <button onClick={() => setAnswer('Tidak dikirim')} className="h-10 rounded-full px-4 font-medium hover:bg-background">Jangan kirim</button>
          </>
        )}
      </div>
    </section>
  )
}

export const controls = {
  count: { type: 'range', label: 'Jumlah penerima', min: 1, max: 200, step: 1, default: 24 },
} satisfies Controls
