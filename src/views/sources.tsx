'use client'
import { useDeferredValue, useMemo } from 'react'
import { ExternalLink } from 'lucide-react'
import { Link } from '@/components/link'
import { BookmarkButton, Button, Chip, SearchField, Select } from '@/components/ui'
import linkData from '@/generated/links.json'
import registries from '@/content/registries.json'
import { useLang, useT } from '@/lib/i18n'
import { findTopic, topicTitle } from '@/lib/registry'
import { useSearch } from '@/lib/search'
import { useBookmarks } from '@/lib/storage'
import { sourceKinds, type ExternalLinks, type Source } from '@/lib/topic'
import { useFilters } from '@/lib/use-filters'
import { usePaged } from '@/lib/use-paged'

const links = linkData as ExternalLinks
const accessLabels = {
  'open-source': { id: 'Open source', en: 'Open source' },
  gratis: { id: 'Ada yang gratis', en: 'Free option' },
  berbayar: { id: 'Ada paket berbayar', en: 'Paid plans' },
}

const topicsBySource = new Map<string, string[]>()
for (const [slug, entries] of Object.entries(links))
  for (const { source } of entries) topicsBySource.set(source, [...(topicsBySource.get(source) ?? []), slug])

const host = (url: string) => new URL(url).hostname.replace('www.', '')

export function Sources() {
  const t = useT()
  const { sources } = useSearch()
  const filters = useFilters()
  const isRegistry = filters.get('tab') === 'registry'
  return (
    <div className="mx-auto max-w-[90rem] px-4 pt-10 pb-24 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">{t('Sumber', 'Resources')}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {t(
          'Pintu ke library komponen, efek, inspirasi, dan alat bantu. Semua tautan membuka situs aslinya.',
          'Your way into component libraries, effects, inspiration, and tools. Every link opens the original site.',
        )}
      </p>
      <div role="group" aria-label={t('Daftar', 'List')} className="mt-6 flex gap-1.5">
        <Chip active={!isRegistry} onClick={filters.clear}>
          {t('Pilihan', 'Curated')} ({sources.length})
        </Chip>
        <Chip active={isRegistry} onClick={() => filters.set('tab', 'registry')}>
          {t('Registry shadcn', 'shadcn registries')} ({registries.items.length})
        </Chip>
      </div>
      <div className="mt-5">
        <SearchField value={filters.get('q')} onChange={(v) => filters.set('q', v)} label={t('Nama, framework, atau kegunaan…', 'Name, framework, or purpose…')} />
      </div>
      {isRegistry ? <RegistryList filters={filters} /> : <SourceList filters={filters} />}
    </div>
  )
}

type Filters = ReturnType<typeof useFilters>

function SourceList({ filters }: { filters: Filters }) {
  const t = useT()
  const lang = useLang()
  const { sources, searchSources } = useSearch()
  const stacks = useMemo(
    () =>
      [...Map.groupBy(sources.flatMap((s) => s.stack), (s) => s)].sort((a, b) => b[1].length - a[1].length).map(([name]) => name),
    [sources],
  )
  const { slugs: saved } = useBookmarks('sources')
  const kind = filters.get('jenis')
  const stack = filters.get('stack')
  const access = filters.get('akses')
  const query = useDeferredValue(filters.get('q'))
  const matches = useMemo(() => searchSources(query), [searchSources, query])
  const results = matches.filter(
    (s) =>
      (!kind || (kind === 'tersimpan' ? saved.includes(s.id) : s.kind === kind)) &&
      (!stack || s.stack.includes(stack)) &&
      (!access || s.access?.includes(access as keyof typeof accessLabels)),
  )
  const { visible, sentinel } = usePaged(results, filters.key, 48)

  return (
    <>
      <div role="group" aria-label={t('Jenis', 'Type')} className="mt-4 flex flex-wrap gap-1.5">
        {[{ id: '', label: t('Semua', 'All') }, ...sourceKinds.map((k) => ({ id: k.id as string, label: k.label[lang] })), { id: 'tersimpan', label: `${t('Tersimpan', 'Saved')} (${saved.length})` }].map((k) => (
          <Chip key={k.id} active={kind === k.id} onClick={() => filters.set('jenis', k.id)}>
            {k.label}
          </Chip>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Select aria-label="Framework" value={stack} onChange={(e) => filters.set('stack', e.target.value)}>
          <option value="">{t('Semua framework', 'All frameworks')}</option>
          {stacks.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </Select>
        <Select aria-label={t('Akses', 'Access')} value={access} onChange={(e) => filters.set('akses', e.target.value)}>
          <option value="">{t('Semua akses', 'Any access')}</option>
          {Object.entries(accessLabels).map(([id, label]) => (
            <option key={id} value={id}>
              {label[lang]}
            </option>
          ))}
        </Select>
      </div>
      <div className="mt-6 flex h-8 items-center gap-2 text-sm text-muted-foreground">
        <p aria-live="polite">{results.length} {t('sumber', 'resources')}</p>
        {filters.key && (
          <Button variant="ghost" size="sm" onClick={filters.clear}>
            {t('Hapus saringan', 'Clear filters')}
          </Button>
        )}
      </div>
      {results.length === 0 && <p className="mt-6 text-muted-foreground">{t('Tidak ada sumber yang cocok. Kurangi saringannya.', 'No matching resources. Remove a filter.')}</p>}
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
  const t = useT()
  const lang = useLang()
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
        {[...source.stack, ...(source.access?.map((a) => accessLabels[a][lang]) ?? [t('Akses: cek di situsnya', 'Access: check their site')])].join(' · ')}
      </p>
      {topics.length > 0 && (
        <p className="relative z-1 mt-2 text-xs">
          <span className="text-muted-foreground">{t('Contoh', 'Examples')}: </span>
          {topics.slice(0, 4).map((slug, i) => (
            <span key={slug}>
              {i > 0 && ', '}
              <Link to={`/docs/${slug}`} className="text-link hover:underline">
                {topicTitle(findTopic(slug)!, lang)}
              </Link>
            </span>
          ))}
        </p>
      )}
    </li>
  )
}

function RegistryList({ filters }: { filters: Filters }) {
  const t = useT()
  const q = useDeferredValue(filters.get('q')).trim().toLowerCase()
  const results = registries.items.filter((r) => `${r.name} ${r.description}`.toLowerCase().includes(q))
  const { visible, sentinel } = usePaged(results, filters.key, 60)
  return (
    <>
      <p className="mt-5 text-sm text-muted-foreground">
        <span aria-live="polite">{results.length} {t('registry', 'registries')}</span> · {t('Nama dan deskripsi berasal dari', 'Names and descriptions come from the')}{' '}
        <a href="https://ui.shadcn.com/docs/directory" target="_blank" rel="noreferrer" className="text-link underline underline-offset-4">
          {t('direktori resmi shadcn/ui', 'official shadcn/ui directory')}
        </a>
        , {t('diambil', 'fetched')} {registries.fetchedAt}. {t('Tinjau kodenya sebelum memasang.', 'Review the code before installing.')}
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
