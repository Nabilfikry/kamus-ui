import { useDeferredValue, useMemo } from 'react'
import { ExternalLink } from 'lucide-react'
import { Link } from 'react-router'
import links from 'virtual:content/links'
import { BookmarkButton, Button, Chip, SearchField, Select } from '@/components/ui'
import registries from '@/content/registries.json'
import { findTopic } from '@/lib/registry'
import { searchSources, sources } from '@/lib/search'
import { site } from '@/lib/site'
import { useBookmarks } from '@/lib/storage'
import { sourceKinds, type Source } from '@/lib/topic'
import { useFilters } from '@/lib/use-filters'
import { usePaged } from '@/lib/use-paged'

const accessLabels = { 'open-source': 'Open source', gratis: 'Ada yang gratis', berbayar: 'Ada paket berbayar' }
const stacks = [...Map.groupBy(sources.flatMap((s) => s.stack), (s) => s)]
  .sort((a, b) => b[1].length - a[1].length)
  .map(([name]) => name)

const topicsBySource = new Map<string, string[]>()
for (const [slug, entries] of Object.entries(links))
  for (const { source } of entries) topicsBySource.set(source, [...(topicsBySource.get(source) ?? []), slug])

const host = (url: string) => new URL(url).hostname.replace('www.', '')

export function Sources() {
  const filters = useFilters()
  const isRegistry = filters.get('tab') === 'registry'
  return (
    <div className="mx-auto max-w-[90rem] px-4 pt-10 pb-24 sm:px-6">
      <title>{`Sumber · ${site.name}`}</title>
      <h1 className="text-3xl font-semibold tracking-tight">Sumber</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Pintu ke library komponen, efek, inspirasi, dan alat bantu. Semua tautan membuka situs aslinya.
      </p>
      <div role="group" aria-label="Daftar" className="mt-6 flex gap-1.5">
        <Chip active={!isRegistry} onClick={filters.clear}>
          Pilihan ({sources.length})
        </Chip>
        <Chip active={isRegistry} onClick={() => filters.set('tab', 'registry')}>
          Registry shadcn ({registries.items.length})
        </Chip>
      </div>
      <div className="mt-5">
        <SearchField value={filters.get('q')} onChange={(v) => filters.set('q', v)} label="Nama, framework, atau kegunaan…" />
      </div>
      {isRegistry ? <RegistryList filters={filters} /> : <SourceList filters={filters} />}
    </div>
  )
}

type Filters = ReturnType<typeof useFilters>

function SourceList({ filters }: { filters: Filters }) {
  const { slugs: saved } = useBookmarks('sources')
  const kind = filters.get('jenis')
  const stack = filters.get('stack')
  const access = filters.get('akses')
  const query = useDeferredValue(filters.get('q'))
  const matches = useMemo(() => searchSources(query), [query])
  const results = matches.filter(
    (s) =>
      (!kind || (kind === 'tersimpan' ? saved.includes(s.id) : s.kind === kind)) &&
      (!stack || s.stack.includes(stack)) &&
      (!access || s.access?.includes(access as keyof typeof accessLabels)),
  )
  const { visible, sentinel } = usePaged(results, filters.key, 48)

  return (
    <>
      <div role="group" aria-label="Jenis" className="mt-4 flex flex-wrap gap-1.5">
        {[{ id: '', label: 'Semua' }, ...sourceKinds, { id: 'tersimpan', label: `Tersimpan (${saved.length})` }].map((k) => (
          <Chip key={k.id} active={kind === k.id} onClick={() => filters.set('jenis', k.id)}>
            {k.label}
          </Chip>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Select aria-label="Framework" value={stack} onChange={(e) => filters.set('stack', e.target.value)}>
          <option value="">Semua framework</option>
          {stacks.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </Select>
        <Select aria-label="Akses" value={access} onChange={(e) => filters.set('akses', e.target.value)}>
          <option value="">Semua akses</option>
          {Object.entries(accessLabels).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </Select>
      </div>
      <div className="mt-6 flex h-8 items-center gap-2 text-sm text-muted-foreground">
        <p aria-live="polite">{results.length} sumber</p>
        {filters.key && (
          <Button variant="ghost" size="sm" onClick={filters.clear}>
            Hapus saringan
          </Button>
        )}
      </div>
      {results.length === 0 && <p className="mt-6 text-muted-foreground">Tidak ada sumber yang cocok. Kurangi saringannya.</p>}
      <ul className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((source) => (
          <SourceCard key={source.id} source={source} />
        ))}
      </ul>
      {sentinel}
    </>
  )
}

function SourceCard({ source }: { source: Source }) {
  const topics = topicsBySource.get(source.id) ?? []
  return (
    <li className="relative flex flex-col rounded-2xl border bg-card p-4 transition-colors hover:border-input">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <h2 className="font-medium">
            <a href={source.url} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:rounded-2xl hover:text-link">
              {source.name} <ExternalLink className="inline size-3.5 text-muted-foreground" />
            </a>
          </h2>
          <p className="truncate text-xs text-muted-foreground">{host(source.url)}</p>
        </div>
        <div className="relative z-1 -mt-1 -mr-1">
          <BookmarkButton id={source.id} name={source.name} kind="sources" />
        </div>
      </div>
      <p className="mt-2 flex-1 text-sm leading-6">{source.description}</p>
      <p className="mt-3 text-xs text-muted-foreground">
        {[...source.stack, ...(source.access?.map((a) => accessLabels[a]) ?? ['Akses: cek di situsnya'])].join(' · ')}
      </p>
      {topics.length > 0 && (
        <p className="relative z-1 mt-2 text-xs">
          <span className="text-muted-foreground">Contoh: </span>
          {topics.slice(0, 4).map((slug, i) => (
            <span key={slug}>
              {i > 0 && ', '}
              <Link to={`/docs/${slug}`} className="text-link hover:underline">
                {findTopic(slug)!.title}
              </Link>
            </span>
          ))}
        </p>
      )}
    </li>
  )
}

function RegistryList({ filters }: { filters: Filters }) {
  const q = useDeferredValue(filters.get('q')).trim().toLowerCase()
  const results = registries.items.filter((r) => `${r.name} ${r.description}`.toLowerCase().includes(q))
  const { visible, sentinel } = usePaged(results, filters.key, 60)
  return (
    <>
      <p className="mt-5 text-sm text-muted-foreground">
        <span aria-live="polite">{results.length} registry</span> · Nama dan deskripsi berasal dari{' '}
        <a href="https://ui.shadcn.com/docs/directory" target="_blank" rel="noreferrer" className="text-link underline underline-offset-4">
          direktori resmi shadcn/ui
        </a>
        , diambil {registries.fetchedAt}. Tinjau kodenya sebelum memasang.
      </p>
      <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((r) => (
          <li key={r.name} className="border-t py-3">
            <a href={r.homepage} target="_blank" rel="noreferrer" className="font-medium hover:text-link">
              {r.name}
            </a>
            <p className="line-clamp-2 text-sm text-muted-foreground" lang="en">
              {r.description}
            </p>
          </li>
        ))}
      </ul>
      {sentinel}
    </>
  )
}
