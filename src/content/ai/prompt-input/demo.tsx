import type { Controls } from '@/lib/controls'
import { useEffect, useState } from 'react'
import { ArrowUp, Paperclip, Square, X } from 'lucide-react'

export default function PromptInput({ seconds = 2, radius = 22 }) {
  const [text, setText] = useState('')
  const [files, setFiles] = useState(['catatan-rapat.pdf'])
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    if (!busy) return
    const id = setTimeout(() => setBusy(false), seconds * 1000)
    return () => clearTimeout(id)
  }, [busy, seconds])
  const send = () => { if (text.trim()) { setBusy(true); setText('') } }
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (busy) setBusy(false); else send() }} style={{ borderRadius: radius }} className="w-full max-w-md border border-input bg-card p-3 text-sm focus-within:border-chart-5">
      {files.map((file) => (
        <span key={file} className="mb-2 inline-flex items-center gap-2 rounded-lg bg-chart-3/20 px-2.5 py-1.5">{file}<button type="button" aria-label={`Hapus ${file}`} onClick={() => setFiles([])}><X className="size-3.5" /></button></span>
      ))}
      <textarea
        aria-label="Pesan"
        placeholder="Tanyakan sesuatu tentang file ini"
        rows={1}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !busy) { e.preventDefault(); send() } }}
        className="block max-h-40 w-full resize-none bg-transparent px-1.5 text-base leading-7 outline-none [field-sizing:content] placeholder:text-muted-foreground"
      />
      <div className="mt-2 flex items-center justify-between">
        <button type="button" aria-label="Tambah lampiran" onClick={() => setFiles(['catatan-rapat.pdf'])} className="grid size-9 place-items-center rounded-full hover:bg-muted"><Paperclip className="size-4.5" /></button>
        <button aria-label={busy ? 'Berhenti' : 'Kirim'} disabled={!busy && !text.trim()} className="grid size-9 place-items-center rounded-full bg-[#6d28d9] text-white disabled:opacity-35">{busy ? <Square className="size-3.5 fill-current" /> : <ArrowUp className="size-4.5" />}</button>
      </div>
    </form>
  )
}

export const controls = {
  seconds: { type: 'range', label: 'Lama menjawab', min: 1, max: 8, step: 1, default: 2, unit: ' detik' },
  radius: { type: 'range', label: 'Radius', min: 8, max: 30, step: 2, default: 22, unit: ' px' },
} satisfies Controls
