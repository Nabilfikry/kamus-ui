import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

const code = `const total = harga * jumlah
kirim(total)`

export default function CodeBlock() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(code).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <figure className="w-full max-w-sm overflow-hidden rounded-xl border bg-card">
      <figcaption className="flex items-center justify-between border-b py-1.5 pr-1.5 pl-4 font-mono text-xs text-muted-foreground">
        hitung.js
        <button onClick={copy} className="flex h-7 items-center gap-1.5 rounded-md px-2 hover:bg-muted">
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          <span aria-live="polite">{copied ? 'Tersalin' : 'Salin'}</span>
        </button>
      </figcaption>
      <pre tabIndex={0} className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-6">
        <span className="text-chart-5">const</span> total <span className="text-chart-4">=</span> harga <span className="text-chart-4">*</span> jumlah{'\n'}
        <span className="text-chart-1">kirim</span>(total)
      </pre>
    </figure>
  )
}
