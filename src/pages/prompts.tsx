import { useState } from 'react'
import { Link } from 'react-router'
import { CopyButton } from '@/components/code-block'
import { Select } from '@/components/ui'
import templates from '@/content/prompts'
import { cn } from '@/lib/cn'
import { blanksOf, fillPrompt, type PromptTemplate } from '@/lib/prompt'
import { site } from '@/lib/site'
import { useFilters } from '@/lib/use-filters'

const groups = [...Map.groupBy(templates, (t) => t.group)]

export function Prompts() {
  const filters = useFilters()
  const selected = templates.find((t) => t.title === filters.get('pilih')) ?? templates[0]
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-24 sm:px-6">
      <title>{`Prompt AI · ${site.name}`}</title>
      <h1 className="text-3xl font-semibold tracking-tight">Prompt AI</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Pilih tugasnya, isi bagian yang kosong, lalu salin ke asisten AI Anda. Untuk satu komponen atau efek, pakai tab Prompt AI di{' '}
        <Link to="/docs" className="text-link underline underline-offset-4">
          halaman topiknya
        </Link>
        .
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <Select
          aria-label="Pilih prompt"
          value={selected.title}
          onChange={(e) => filters.set('pilih', e.target.value)}
          className="h-11 w-full lg:hidden"
        >
          {groups.map(([group, items]) => (
            <optgroup key={group} label={group}>
              {items.map((t) => (
                <option key={t.title}>{t.title}</option>
              ))}
            </optgroup>
          ))}
        </Select>
        <div className="hidden space-y-6 lg:block">
          {groups.map(([group, items]) => (
            <div key={group}>
              <h2 className="mb-1 px-3 text-xs text-muted-foreground">{group}</h2>
              {items.map((t) => (
                <button
                  key={t.title}
                  type="button"
                  aria-pressed={t === selected}
                  onClick={() => filters.set('pilih', t.title)}
                  className={cn(
                    'block w-full rounded-lg px-3 py-1.5 text-left text-sm font-medium',
                    t === selected ? 'bg-accent text-link' : 'hover:bg-muted',
                  )}
                >
                  {t.title}
                </button>
              ))}
            </div>
          ))}
        </div>
        <Editor key={selected.title} template={selected} />
      </div>
    </div>
  )
}

function Editor({ template }: { template: PromptTemplate }) {
  const [values, setValues] = useState<Record<string, string>>({})
  const text = fillPrompt(template.text, values)
  return (
    <section aria-label={template.title} className="min-w-0 lg:sticky lg:top-20 lg:self-start">
      <h2 className="text-xl font-semibold tracking-tight">{template.title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{template.description}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {blanksOf(template.text).map((name) => (
          <label key={name} className="text-sm font-medium first-letter:uppercase">
            <span className="block first-letter:uppercase">{name}</span>
            <input
              value={values[name] ?? ''}
              onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
              className="mt-1.5 h-10 w-full rounded-lg border border-input bg-background px-3 text-base font-normal sm:text-sm"
            />
          </label>
        ))}
      </div>
      <div className="mt-5 overflow-hidden rounded-2xl border bg-card">
        <div className="flex justify-end border-b p-2">
          <CopyButton text={text} label="Salin prompt" />
        </div>
        <pre tabIndex={0} aria-label="Isi prompt" className="max-h-128 overflow-auto p-4 font-mono text-[0.8125rem] leading-6 whitespace-pre-wrap">
          {text}
        </pre>
      </div>
    </section>
  )
}
