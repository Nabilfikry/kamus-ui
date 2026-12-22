import { useDeferredValue, useLayoutEffect, useMemo, useState } from 'react'
import { Command } from 'cmdk'
import { ExternalLink, Search } from 'lucide-react'
import { useNavigate } from 'react-router'
import { categoryLabel, topicsByCategory } from '@/lib/registry'
import { searchSources, searchTerms, searchTopics } from '@/lib/search'
import { fields, sourceKinds } from '@/lib/topic'

type Row = { id: string; name: string; aliases?: string[]; text: string; note: string; path?: string; url?: string }
type Group = { heading: string; rows: Row[] }

const topicRows = (q: string): Row[] =>
  searchTopics(q)
    .slice(0, 12)
    .map((t) => ({ id: `t-${t.slug}`, name: t.title, aliases: t.aliases, text: t.summary, note: categoryLabel(t.category), path: `/docs/${t.slug}` }))
const termRows = (q: string): Row[] =>
  searchTerms(q)
    .slice(0, 8)
    .map((t) => ({ id: `i-${t.slug}`, name: t.name, aliases: t.aliases, text: t.definition, note: fields.find((f) => f.id === t.field)!.label, path: `/istilah/${t.slug}` }))
const sourceRows = (q: string): Row[] =>
  searchSources(q)
    .slice(0, 6)
    .map((s) => ({ id: `s-${s.id}`, name: s.name, text: s.description, note: sourceKinds.find((k) => k.id === s.kind)!.label, url: s.url }))

const start: Group[] = [
  {
    heading: 'Halaman',
    rows: [
      { id: 'p-galeri', name: 'Galeri', text: 'Cari lewat contoh yang bergerak', note: '', path: '/galeri' },
      { id: 'p-istilah', name: 'Istilah', text: 'Arti istilah frontend dan UI/UX', note: '', path: '/istilah' },
      { id: 'p-sumber', name: 'Sumber', text: 'Library, inspirasi, dan alat bantu', note: '', path: '/sumber' },
      { id: 'p-prompt', name: 'Prompt', text: 'Template prompt untuk AI', note: '', path: '/prompt' },
      { id: 'p-suara', name: 'Suara', text: 'Efek suara untuk interaksi', note: '', path: '/suara' },
    ],
  },
  {
    heading: 'Kategori',
    rows: topicsByCategory.map((c) => ({ id: `k-${c.id}`, name: c.label, text: c.description, note: `${c.topics.length} topik`, path: `/galeri?kategori=${c.id}` })),
  },
]

function find(query: string): Group[] {
  const q = query.trim().toLowerCase()
  if (!q) return start
  const rank = ({ rows: [row] }: Group) => {
    const names = [row.name, ...(row.aliases ?? [])].map((n) => n.toLowerCase())
    return names.includes(q) ? 0 : names.some((n) => n.startsWith(q)) ? 1 : 2
  }
  return [
    { heading: 'Topik', rows: topicRows(q) },
    { heading: 'Istilah', rows: termRows(q) },
    { heading: 'Sumber', rows: sourceRows(q) },
  ]
    .filter((g) => g.rows.length > 0)
    .sort((a, b) => rank(a) - rank(b))
}

type Props = { open: boolean; query: string; onQueryChange: (query: string) => void; onOpenChange: (open: boolean) => void }

export default function SearchPalette({ open, query, onQueryChange, onOpenChange }: Props) {
  const navigate = useNavigate()
  const deferred = useDeferredValue(query)
  const results = useMemo(() => find(deferred), [deferred])
  // Hasil datang belakangan, jadi baris pertama dipilih sendiri supaya Enter selalu bekerja.
  const [selected, setSelected] = useState('')
  useLayoutEffect(() => setSelected(results[0]?.rows[0].id ?? ''), [results, open])
  const choose = (row: Row) => {
    onOpenChange(false)
    if (row.path) navigate(row.path)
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
      label="Cari topik, istilah, dan sumber"
      overlayClassName="fixed inset-0 z-50 bg-black/65"
      contentClassName="fixed inset-x-3 top-[12vh] z-50 mx-auto max-w-xl overflow-hidden rounded-2xl border bg-popover shadow-2xl outline-none"
    >
      <div className="flex items-center gap-3 border-b px-4">
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <Command.Input
          value={query}
          onValueChange={onQueryChange}
          placeholder="Nama atau ciri-cirinya…"
          className="h-13 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
        />
        <kbd className="hidden rounded border px-1.5 py-0.5 font-mono text-[0.6875rem] text-muted-foreground sm:block">Esc</kbd>
      </div>
      <Command.List className="max-h-[min(28rem,65vh)] overflow-y-auto p-2">
        <Command.Empty className="px-4 py-10 text-center text-sm text-muted-foreground">
          Tidak ada hasil untuk “{query}”. Coba kata yang lebih umum.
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
                    {row.name} {row.url && <ExternalLink className="inline size-3.5 text-muted-foreground" aria-label="membuka situs lain" />}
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
