'use client'
import { useDeferredValue, useMemo } from 'react'
import { TopicCard } from '@/components/topic-card'
import { Button, Chip, SearchField, Select } from '@/components/ui'
import { topicsByCategory } from '@/lib/registry'
import { useLang, useT } from '@/lib/i18n'
import { useSearch } from '@/lib/search'
import { useBookmarks } from '@/lib/storage'
import { facets, tagsEn } from '@/lib/topic'
import { useFilters } from '@/lib/use-filters'
import { usePaged } from '@/lib/use-paged'

export function Gallery() {
  const t = useT()
  const lang = useLang()
  const { searchTopics } = useSearch()
  const filters = useFilters()
  const { slugs: saved } = useBookmarks()
  const query = filters.get('q')
  const category = filters.get('kategori')
  const tags = facets.map((f) => filters.get(f.id)).filter(Boolean)

  const deferred = useDeferredValue(query)
  const matches = useMemo(() => searchTopics(deferred), [searchTopics, deferred])
  const results = matches.filter(
    (t) =>
      (!category || (category === 'tersimpan' ? saved.includes(t.slug) : t.category === category)) &&
      tags.every((tag) => t.tags.includes(tag)),
  )
  const { visible, sentinel } = usePaged(results, filters.key)
  const emptySaved = category === 'tersimpan' && saved.length === 0

  return (
    <div className="mx-auto max-w-[90rem] px-4 pt-10 pb-24 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">{t('Galeri', 'Gallery')}</h1>
      <p className="mt-2 text-muted-foreground">{t('Lupa namanya? Pilih ciri-cirinya, lalu cocokkan dengan contoh yang bergerak.', 'Forgot the name? Pick its traits, then match them with a live example.')}</p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <SearchField value={query} onChange={(v) => filters.set('q', v)} label={t('Saring topik…', 'Filter topics…')} />
        <Select
          aria-label={t('Kategori', 'Category')}
          value={category}
          onChange={(e) => filters.set('kategori', e.target.value)}
          className="h-10"
        >
          <option value="">{t('Semua kategori', 'All categories')}</option>
          {topicsByCategory.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label[lang]} ({c.topics.length})
            </option>
          ))}
          <option value="tersimpan">{t('Tersimpan', 'Saved')} ({saved.length})</option>
        </Select>
      </div>

      <div className="mt-5 space-y-2.5">
        {facets.map((facet) => (
          <div key={facet.id} role="group" aria-label={facet.label[lang]} className="flex flex-wrap items-center gap-1.5">
            <span className="w-full text-sm text-muted-foreground sm:w-28">{facet.label[lang]}</span>
            {facet.tags.map((tag) => {
              const active = filters.get(facet.id) === tag
              return (
                <Chip key={tag} active={active} onClick={() => filters.set(facet.id, active ? '' : tag)}>
                  {(lang === 'en' && tagsEn[tag]) || tag.replace('-', ' ')}
                </Chip>
              )
            })}
          </div>
        ))}
      </div>

      <div className="mt-6 flex h-8 items-center gap-2 text-sm text-muted-foreground">
        <p aria-live="polite">{results.length} {t('topik', 'topics')}</p>
        {filters.key && (
          <Button variant="ghost" size="sm" onClick={filters.clear}>
            {t('Hapus saringan', 'Clear filters')}
          </Button>
        )}
      </div>

      {results.length > 0 ? (
        <>
          <div className="mt-2 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((topic) => (
              <TopicCard key={topic.slug} topic={topic} summary={topic.summary} />
            ))}
          </div>
          {sentinel}
        </>
      ) : (
        <div className="mt-2 rounded-2xl border px-6 py-16 text-center">
          <p className="font-medium">{emptySaved ? t('Belum ada topik tersimpan', 'No saved topics yet') : t('Tidak ada topik yang cocok', 'No matching topics')}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {emptySaved
              ? t('Tekan ikon penanda pada topik mana pun untuk menyimpannya di browser ini.', 'Press the bookmark icon on any topic to save it in this browser.')
              : t('Kurangi satu ciri atau coba kata lain.', 'Remove a trait or try another word.')}
          </p>
        </div>
      )}
    </div>
  )
}
