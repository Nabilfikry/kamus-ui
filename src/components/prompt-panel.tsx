import { useState } from 'react'
import type { Controls, Values } from '@/lib/controls'
import { buildPrompt, stacks, type Stack } from '@/lib/prompt'
import type { TopicDetail } from '@/lib/topic'
import { CopyButton } from './code-block'
import { Checkbox, Select } from './ui'

type Props = { detail: TopicDetail; controls?: Controls; values?: Values; code?: string }

export function PromptPanel({ detail, controls, values, code }: Props) {
  const [stack, setStack] = useState<Stack>(stacks[0])
  const [withCode, setWithCode] = useState(true)
  const prompt = buildPrompt({ detail, stack, controls, values, code: withCode ? code : undefined })
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b py-2 pr-2 pl-3">
        <Select
          aria-label="Teknologi tujuan"
          value={stack}
          onChange={(e) => setStack(e.target.value as Stack)}
          className="max-w-full"
        >
          {stacks.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </Select>
        {code && (
          <label className="flex h-9 cursor-pointer items-center gap-2.5 text-sm font-medium select-none">
            <Checkbox checked={withCode} onChange={(e) => setWithCode(e.target.checked)} />
            Sertakan kode
          </label>
        )}
        <div className="ml-auto">
          <CopyButton text={prompt} label="Salin prompt" />
        </div>
      </div>
      <pre tabIndex={0} aria-label="Isi prompt" className="max-h-96 overflow-auto p-4 font-mono text-[0.8125rem] leading-6 whitespace-pre-wrap">
        {prompt}
      </pre>
    </div>
  )
}
