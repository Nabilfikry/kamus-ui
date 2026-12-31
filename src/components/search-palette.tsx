'use client'
import { useDeferredValue, useLayoutEffect, useMemo, useState } from 'react'
import { Command } from 'cmdk'
import { ExternalLink, Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { categoryLabel, topicsByCategory } from '@/lib/registry'
import { useLang, useT } from '@/lib/i18n'
import { localPath, translate, type Lang } from '@/lib/lang'
import { useSearch, type SearchIndex } from '@/lib/search'
import { fields, sourceKinds } from '@/lib/topic'

type Row = { id: string; name: string; aliases?: string[]; text: string; note: string; path?: string; url?: string }
type Group = { heading: string; rows: Row[] }

const topicRows = ({ searchTopics }: SearchIndex, lang: Lang, q: string): Row[] =>
  searchTopics(q)
    .slice(0, 12)
    .map((t) => ({ id: `t-${t.slug}`, name: t.title, aliases: t.aliases, text: t.summary, note: categoryLabel(t.category, lang), path: `/docs/${t.slug}` }))
const termRows = ({ searchTerms }: SearchIndex, lang: Lang, q: string): Row[] =>
  searchTerms(q)
    .slice(0, 8)
    .map((t) => ({ id: `i-${t.slug}`, name: t.name, aliases: t.aliases, text: t.definition, note: fields.find((f) => f.id === t.field)!.label[lang], path: `/istilah/${t.slug}` }))
const sourceRows = ({ searchSources }: SearchIndex, lang: Lang, q: string): Row[] =>
  searchSources(q)
    .slice(0, 6)
    .map((s) => ({ id: `s-${s.id}`, name: s.name, text: s.description, note: sourceKinds.find((k) => k.id === s.kind)!.label[lang], url: s.url }))

function start(lang: Lang): Group[] {
  const t = translate(lang)
  return [
    {
      heading: t('Halaman', 'Pages'),
      rows: [
        { id: 'p-galeri', name: t('Galeri', 'Gallery'), text: t('Cari lewat contoh yang bergerak', 'Browse live examples'), note: '', path: '/galeri' },
        { id: 'p-tren', name: t('Tren desain', 'Design trends'), text: t('Gaya visual yang sedang naik', 'Rising visual styles'), note: '', path: '/tren' },
        { id: 'p-istilah', name: t('Istilah', 'Glossary'), text: t('Arti istilah frontend dan UI/UX', 'Frontend and UI/UX terms explained'), note: '', path: '/istilah' },
        { id: 'p-sumber', name: t('Sumber', 'Resources'), text: t('Library, inspirasi, dan alat bantu', 'Libraries, inspiration, and tools'), note: '', path: '/sumber' },
        { id: 'p-prompt', name: t('Prompt', 'Prompts'), text: t('Template prompt untuk AI', 'Prompt templates for AI'), note: '', path: '/prompt' },
        { id: 'p-suara', name: t('Suara', 'Sounds'), text: t('Efek suara untuk interaksi', 'Sound effects for interactions'), note: '', path: '/suara' },
      ],
    },
    {
      heading: t('Kategori', 'Categories'),
      rows: topicsByCategory.map((c) => ({ id: `k-${c.id}`, name: c.label[lang], text: c.description[lang], note: `${c.topics.length} ${t('topik', 'topics')}`, path: `/kategori/${c.id}` })),
    },
  ]
}

function find(index: SearchIndex, lang: Lang, query: string): Group[] {
  const q = query.trim().toLowerCase()
  if (!q) return start(lang)
  const t = translate(lang)
  const rank = ({ rows: [row] }: Group) => {
    const names = [row.name, ...(row.aliases ?? [])].map((n) => n.toLowerCase())
    return names.includes(q) ? 0 : names.some((n) => n.startsWith(q)) ? 1 : 2
  }
  return [
    { heading: t('Topik', 'Topics'), rows: topicRows(index, lang, q) },
    { heading: t('Istilah', 'Glossary'), rows: termRows(index, lang, q) },
    { heading: t('Sumber', 'Resources'), rows: sourceRows(index, lang, q) },
  ]
    .filter((g) => g.rows.length > 0)
    .sort((a, b) => rank(a) - rank(b))
}

type Props = { open: boolean; query: string; onQueryChange: (query: string) => void; onOpenChange: (open: boolean) => void }

export default function SearchPalette({ open, query, onQueryChange, onOpenChange }: Props) {
  const router = useRouter()
  const lang = useLang()
  const t = useT()
  const index = useSearch()
  const deferred = useDeferredValue(query)
  const results = useMemo(() => find(index, lang, deferred), [index, lang, deferred])
  // Hasil datang belakangan, jadi baris pertama dipilih sendiri supaya Enter selalu bekerja.
  const [selected, setSelected] = useState('')
  useLayoutEffect(() => setSelected(results[0]?.rows[0].id ?? ''), [results, open])
  const choose = (row: Row) => {
    onOpenChange(false)
    if (row.path) router.push(localPath(lang, row.path))
    else window.open(row.url, '_blank', 'noreferrer')
  }

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      value={selected}
      onValueChange={setSelected}
      shouldFilter={false}
      loop
      label={t('Cari topik, istilah, dan sumber', 'Search topics, terms, and resources')}
      overlayClassName="fixed inset-0 z-50 bg-black/65"
      contentClassName="fixed inset-x-3 top-[12vh] z-50 mx-auto max-w-xl overflow-hidden rounded-2xl border bg-popover shadow-2xl outline-none"
    >
      <div className="flex items-center gap-3 border-b px-4">
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <Command.Input
          value={query}
          onValueChange={onQueryChange}
          placeholder={t('Nama atau ciri-cirinya…', 'Name it or describe it…')}
          className="h-13 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
        />
        <kbd className="hidden rounded border px-1.5 py-0.5 font-mono text-[0.6875rem] text-muted-foreground sm:block">Esc</kbd>
      </div>
      <Command.List className="max-h-[min(28rem,65vh)] overflow-y-auto p-2">
        <Command.Empty className="px-4 py-10 text-center text-sm text-muted-foreground">
          {t(`Tidak ada hasil untuk “${query}”. Coba kata yang lebih umum.`, `No results for “${query}”. Try a more general word.`)}
        </Command.Empty>
        {results.map((group) => (
          <Command.Group
            key={group.heading}
            heading={group.heading}
            className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted-foreground"
          >
            {group.rows.map((row) => (
              <Command.Item
                key={row.id}
                value={row.id}
                onSelect={() => choose(row)}
                className="flex scroll-my-2 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm data-[selected=true]:bg-accent"
              >
                <span className="min-w-0 flex-1">
                  <span className="font-medium">
                    {row.name} {row.url && <ExternalLink className="inline size-3.5 text-muted-foreground" aria-label={t('membuka situs lain', 'opens another site')} />}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">{row.text}</span>
                </span>
                <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">{row.note}</span>
              </Command.Item>
            ))}
          </Command.Group>
        ))}
      </Command.List>
    </Command.Dialog>
  )
}
