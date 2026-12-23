'use client'
import { useState } from 'react'
import type { Controls, Values } from '@/lib/controls'
import { useLang, useT } from '@/lib/i18n'
import { buildPrompt, stacks, type PromptDetail } from '@/lib/prompt'
import { CopyButton } from './code-block'
import { Checkbox, Select } from './ui'

type Props = { detail: PromptDetail; controls?: Controls; values?: Values; code?: string }

export function PromptPanel({ detail, controls, values, code }: Props) {
  const t = useT()
  const lang = useLang()
  const [stack, setStack] = useState<string>(stacks[lang][0])
  const [withCode, setWithCode] = useState(true)
  const prompt = buildPrompt({ lang, detail, stack, controls, values, code: withCode ? code : undefined })
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b py-2 pr-2 pl-3">
        <Select
          aria-label={t('Teknologi tujuan', 'Target stack')}
          value={stack}
          onChange={(e) => setStack(e.target.value)}
          className="max-w-full"
        >
          {stacks[lang].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </Select>
        {code && (
          <label className="flex h-9 cursor-pointer items-center gap-2.5 text-sm font-medium select-none">
            <Checkbox checked={withCode} onChange={(e) => setWithCode(e.target.checked)} />
            {t('Sertakan kode', 'Include code')}
          </label>
        )}
        <div className="ml-auto">
          <CopyButton text={prompt} label={t('Salin prompt', 'Copy prompt')} />
        </div>
      </div>
      <pre tabIndex={0} aria-label={t('Isi prompt', 'Prompt text')} className="max-h-96 overflow-auto p-4 font-mono text-[0.8125rem] leading-6 whitespace-pre-wrap">
        {prompt}
      </pre>
    </div>
  )
}
