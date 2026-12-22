import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { FileText, Upload } from 'lucide-react'

export default function FileUpload({ maxSize = 5 }) {
  const [over, setOver] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const add = (list: FileList | null) => list && setFiles([...files, ...list].slice(-3))
  return (
    <div className="w-full max-w-80 text-sm">
      <label
        onDragOver={(e) => { e.preventDefault(); setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files) }}
        className={`flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors has-focus-visible:border-ring ${over ? 'border-chart-2 bg-chart-2/10' : 'border-input hover:bg-card'}`}
      >
        <Upload className="size-6 text-chart-2" />
        <span className="mt-3 font-medium">Pilih atau jatuhkan file</span>
        <span className="mt-1 text-muted-foreground">Maksimal {maxSize} MB per file</span>
        <input type="file" multiple onChange={(e) => add(e.target.files)} className="sr-only" />
      </label>
      <ul aria-live="polite" className="mt-3 space-y-2">
        {files.map((file, i) => {
          const tooBig = file.size > maxSize * 1024 * 1024
          return (
            <li key={i} className="flex items-center gap-3 rounded-xl border bg-card px-3 py-2">
              <FileText className={`size-4 shrink-0 ${tooBig ? 'text-chart-4' : 'text-chart-2'}`} />
              <span className="min-w-0 flex-1 truncate">{file.name}</span>
              <span className="text-xs text-muted-foreground">{tooBig ? 'Terlalu besar' : `${Math.ceil(file.size / 1024)} KB`}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export const controls = {
  maxSize: { type: 'range', label: 'Batas ukuran', min: 1, max: 50, step: 1, default: 5, unit: ' MB' },
} satisfies Controls
