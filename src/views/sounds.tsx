'use client'
import { useMemo } from 'react'
import { Page } from '@/components/page'
import { SoundRow } from '@/components/sound-list'
import { Chip, SearchField } from '@/components/ui'
import { Slider } from '@/components/ui/slider'
import { useLang, useT } from '@/lib/i18n'
import { soundGroups, soundGroupsEn, sounds } from '@/lib/sounds'
import { useFilters } from '@/lib/use-filters'

export function Sounds() {
  const t = useT()
  const lang = useLang()
  const filters = useFilters()
  const query = filters.get('q')
  const group = filters.get('jenis')
  const pitch = Number(filters.get('nada') || 100)
  const stretch = Number(filters.get('panjang') || 100)
  const tuning = useMemo(() => ({ pitch: pitch / 100, stretch: stretch / 100 }), [pitch, stretch])
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = sounds.filter((s) => (!group || s.group === group) && words.every((w) => `${s.name[lang]} ${s.use[lang]} ${lang === 'en' ? soundGroupsEn[s.group] : s.group} ${s.prompt}`.toLowerCase().includes(w)))

  return (
    <Page narrow title={t('Efek suara', 'Sound effects')} description={<>{t(
          `${sounds.length} suara untuk klik, geser, ketik, dan status. Unduh filenya, atau salin prompt untuk generator audio dan kode Web Audio. Semua dibuat sendiri dan bebas dipakai.`,
          `${sounds.length} sounds for clicks, drags, typing, and status. Download the file, or copy a prompt for an audio generator and the Web Audio code. All made from scratch and free to use.`,
        )}</>}>
      <div className="mt-8 grid gap-x-8 gap-y-4 md:grid-cols-[minmax(0,1fr)_11rem_11rem] md:items-end">
        <SearchField value={query} onChange={(v) => filters.set('q', v)} label={t('Cari suara, misalnya berhasil atau geser', 'Search sounds, such as success or drag')} />
        {[
          { key: 'nada', label: t('Nada', 'Pitch'), value: pitch },
          { key: 'panjang', label: t('Panjang', 'Length'), value: stretch },
        ].map(({ key, label, value }) => (
          <div key={key} className="text-sm">
            <span className="flex justify-between">
              {label} <span className="text-muted-foreground tabular-nums">{value}%</span>
            </span>
            <Slider aria-label={label} min={50} max={200} step={10} value={[Number(value)]} onValueChange={([next]) => filters.set(key, next === 100 ? '' : String(next))} className="mt-2 py-1.5" />
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label={t('Jenis suara', 'Sound type')}>
        <Chip active={!group} onClick={() => filters.set('jenis', '')}>
          {t('Semua', 'All')}
        </Chip>
        {soundGroups.map((g) => (
          <Chip key={g} active={group === g} onClick={() => filters.set('jenis', group === g ? '' : g)}>
            {lang === 'en' ? soundGroupsEn[g] : g}
          </Chip>
        ))}
      </div>
      <ul className="mt-6 divide-y border-y">
        {found.map((sound) => (
          <SoundRow key={sound.id} sound={sound} tuning={tuning} />
        ))}
      </ul>
      {!found.length && <p className="py-10 text-muted-foreground">{t('Tidak ada suara yang cocok. Coba kata lain, misalnya klik atau pesan.', 'No matching sounds. Try another word, such as click or message.')}</p>}
      <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
        {t(
          'Suara sebaiknya hanya menjadi pelengkap. Sediakan tombol untuk mematikannya, dan jangan menyampaikan informasi penting lewat suara saja.',
          'Sound should only be an extra. Provide a way to mute it, and never convey important information through sound alone.',
        )}
      </p>
    </Page>
  )
}
