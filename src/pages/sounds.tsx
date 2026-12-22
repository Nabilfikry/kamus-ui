import { useMemo } from 'react'
import { SoundRow } from '@/components/sound-list'
import { Chip, SearchField } from '@/components/ui'
import { site } from '@/lib/site'
import { soundGroups, sounds } from '@/lib/sounds'
import { useFilters } from '@/lib/use-filters'

export function Sounds() {
  const filters = useFilters()
  const query = filters.get('q')
  const group = filters.get('jenis')
  const pitch = Number(filters.get('nada') || 100)
  const stretch = Number(filters.get('panjang') || 100)
  const tuning = useMemo(() => ({ pitch: pitch / 100, stretch: stretch / 100 }), [pitch, stretch])
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = sounds.filter((s) => (!group || s.group === group) && words.every((w) => `${s.name} ${s.use} ${s.group} ${s.prompt}`.toLowerCase().includes(w)))

  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 pb-24 sm:px-6">
      <title>{`Efek suara · ${site.name}`}</title>
      <meta name="description" content="Efek suara untuk interaksi antarmuka. Putar, unduh sebagai WAV, atau salin prompt dan kodenya." />
      <h1 className="text-3xl font-semibold tracking-tight">Efek suara</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {sounds.length} suara untuk klik, geser, ketik, dan status. Unduh filenya, atau salin prompt untuk generator audio dan kode Web Audio. Semua dibuat sendiri dan bebas dipakai.
      </p>
      <div className="mt-8 grid gap-x-8 gap-y-4 md:grid-cols-[minmax(0,1fr)_11rem_11rem] md:items-end">
        <SearchField value={query} onChange={(v) => filters.set('q', v)} label="Cari suara, misalnya berhasil atau geser" />
        {[
          { key: 'nada', label: 'Nada', value: pitch },
          { key: 'panjang', label: 'Panjang', value: stretch },
        ].map(({ key, label, value }) => (
          <label key={key} className="text-sm">
            <span className="flex justify-between">
              {label} <span className="text-muted-foreground tabular-nums">{value}%</span>
            </span>
            <input type="range" min={50} max={200} step={10} value={value} onChange={(e) => filters.set(key, e.target.value === '100' ? '' : e.target.value)} className="mt-1 w-full accent-primary" />
          </label>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Jenis suara">
        <Chip active={!group} onClick={() => filters.set('jenis', '')}>
          Semua
        </Chip>
        {soundGroups.map((g) => (
          <Chip key={g} active={group === g} onClick={() => filters.set('jenis', group === g ? '' : g)}>
            {g}
          </Chip>
        ))}
      </div>
      <ul className="mt-6 divide-y border-y">
        {found.map((sound) => (
          <SoundRow key={sound.id} sound={sound} tuning={tuning} />
        ))}
      </ul>
      {!found.length && <p className="py-10 text-muted-foreground">Tidak ada suara yang cocok. Coba kata lain, misalnya klik atau pesan.</p>}
      <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
        Suara sebaiknya hanya menjadi pelengkap. Sediakan tombol untuk mematikannya, dan jangan menyampaikan informasi penting lewat suara saja.
      </p>
    </div>
  )
}
