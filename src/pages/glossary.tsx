import { useDeferredValue, useMemo } from 'react'
import { Link } from 'react-router'
import { Chip, SearchField } from '@/components/ui'
import { searchTerms, terms } from '@/lib/search'
import { site } from '@/lib/site'
import { fields, type Term } from '@/lib/topic'
import { useFilters } from '@/lib/use-filters'

const initial = (term: Term) => (/^[a-z]/i.test(term.name) ? term.name[0].toUpperCase() : '#')

export function Glossary() {
  const filters = useFilters()
  const query = filters.get('q')
  const field = filters.get('bidang')
  const deferred = useDeferredValue(query)
  const results = useMemo(() => {
    const found = searchTerms(deferred).filter((t) => !field || t.field === field)
    return deferred.trim() ? found : [...found].sort((a, b) => a.name.localeCompare(b.name))
  }, [deferred, field])
  const sections = deferred.trim() ? [['', results] as const] : [...Map.groupBy(results, initial)]

  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 pb-24 sm:px-6">
      <title>{`Istilah · ${site.name}`}</title>
      <h1 className="text-3xl font-semibold tracking-tight">Istilah</h1>
      <p className="mt-2 text-muted-foreground">{terms.length} istilah frontend dan UI/UX, dijelaskan singkat.</p>
      <div className="mt-6">
        <SearchField value={query} onChange={(v) => filters.set('q', v)} label="Cari istilah…" />
      </div>
      <div role="group" aria-label="Bidang" className="mt-4 flex flex-wrap gap-1.5">
        <Chip active={!field} onClick={() => filters.set('bidang', '')}>
          Semua
        </Chip>
        {fields.map((f) => (
          <Chip key={f.id} active={field === f.id} onClick={() => filters.set('bidang', f.id)}>
            {f.label}
          </Chip>
        ))}
      </div>
      {sections.length > 1 && (
        <nav aria-label="Huruf" className="sticky top-14 z-10 mt-6 flex flex-wrap gap-x-1 border-b bg-background py-2">
          {sections.map(([letter]) => (
            <a key={letter} href={`#huruf-${letter}`} className="grid size-7 place-items-center rounded-md text-sm font-medium hover:bg-muted">
              {letter}
            </a>
          ))}
        </nav>
      )}
      {results.length === 0 && <p className="mt-10 text-muted-foreground">Tidak ada istilah yang cocok. Coba kata yang lebih umum.</p>}
      {sections.map(([letter, items]) => (
        <section key={letter} className="mt-8">
          {letter && (
            <h2 id={`huruf-${letter}`} className="mb-2 scroll-mt-32 text-xl font-semibold text-link">
              {letter}
            </h2>
          )}
          <dl>
            {items.map((term) => (
              <div key={term.slug} className="grid gap-x-6 gap-y-0.5 border-t py-3 [contain-intrinsic-size:auto_4rem] [content-visibility:auto] sm:grid-cols-[14rem_1fr]">
                <dt className="font-medium">
                  <Link to={`/istilah/${term.slug}`} className="hover:text-link">
                    {term.name}
                  </Link>
                </dt>
                <dd className="text-sm leading-6 text-muted-foreground">{term.definition}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}
