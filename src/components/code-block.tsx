'use client'
import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useT } from '@/lib/i18n'
import { Button } from './ui'

/** Clipboard API bisa ditolak (izin, HTTP, tab tak aktif), jadi ada cara lama sebagai cadangan. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const area = Object.assign(document.createElement('textarea'), { value: text, readOnly: true })
    area.style.cssText = 'position:fixed;opacity:0'
    document.body.append(area)
    const focused = document.activeElement as HTMLElement | null
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    focused?.focus()
    if (!ok) throw new Error('Clipboard ditolak')
  }
}

export function CopyButton({ text, label }: { text: string; label?: string }) {
  const t = useT()
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  useEffect(() => {
    if (status === 'idle') return
    const id = setTimeout(() => setStatus('idle'), 1600)
    return () => clearTimeout(id)
  }, [status])
  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={() =>
        copyText(text).then(
          () => setStatus('copied'),
          () => setStatus('failed'),
        )
      }
    >
      {status === 'copied' ? <Check /> : <Copy />}
      <span aria-live="polite">{status === 'copied' ? t('Tersalin', 'Copied') : status === 'failed' ? t('Gagal menyalin', 'Copy failed') : (label ?? t('Salin kode', 'Copy code'))}</span>
    </Button>
  )
}

export function CodeBlock({ code, className }: { code: string; className?: string }) {
  const [html, setHtml] = useState('')
  useEffect(() => {
    let current = true
    import('@/lib/highlight')
      .then((m) => m.highlight(code))
      .then((result) => current && setHtml(result))
      .catch(() => {}) // tanpa pewarnaan, kode tetap tampil sebagai teks biasa
    return () => {
      current = false
    }
  }, [code])
  const style = cn(
    'overflow-auto font-mono text-[0.8125rem] leading-6 [&_pre]:w-max [&_pre]:min-w-full [&_pre]:p-4 [&_pre]:outline-none',
    className,
  )
  return html ? (
    <div className={style} dangerouslySetInnerHTML={{ __html: html }} />
  ) : (
    <div className={style}>
      <pre>{code}</pre>
    </div>
  )
}
