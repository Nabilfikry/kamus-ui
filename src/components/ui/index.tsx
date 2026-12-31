'use client'
/** Komponen aplikasi yang dirangkai dari shadcn/ui di folder ini. */
import type { ComponentProps } from 'react'
import { Bookmark, Search } from 'lucide-react'
import { buttonClass, type Size, type Variant } from '@/lib/button-class'
import { cn } from '@/lib/cn'
import { useT } from '@/lib/i18n'
import { useBookmarks } from '@/lib/storage'
import { InputGroup, InputGroupAddon, InputGroupInput } from './input-group'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from './select'

export function Button({ variant, size, className, ...props }: ComponentProps<'button'> & { variant?: Variant; size?: Size }) {
  return <button type="button" data-slot="button" className={cn(buttonClass(variant, size), className)} {...props} />
}

type BookmarkProps = { id: string; name: string; kind?: 'bookmarks' | 'sources' }

export function BookmarkButton({ id, name, kind }: BookmarkProps) {
  const { slugs, toggle } = useBookmarks(kind)
  const saved = slugs.includes(id)
  const t = useT()
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-pressed={saved}
      aria-label={t(`Simpan ${name}`, `Save ${name}`)}
      title={saved ? t('Hapus dari tersimpan', 'Remove from saved') : t('Simpan', 'Save')}
      onClick={() => toggle(id)}
    >
      <Bookmark className={cn(saved && 'fill-link text-link')} />
    </Button>
  )
}

export function SearchField({ value, onChange, label }: { value: string; onChange: (value: string) => void; label: string }) {
  return (
    <InputGroup className="max-w-md">
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={label} aria-label={label} />
    </InputGroup>
  )
}

export function Chip({ active, ...props }: ComponentProps<'button'> & { active: boolean }) {
  return <Button size="sm" variant={active ? 'primary' : 'outline'} aria-pressed={active} {...props} />
}

export type Option = { value: string; label: string }
export type OptionGroup = { label: string; options: Option[] }

/** Radix menolak nilai string kosong, padahal filter "Semua" memakainya. */
const EMPTY = '_'

type PickerProps = {
  value: string
  onChange: (value: string) => void
  options: (Option | OptionGroup)[]
  id?: string
  className?: string
  'aria-label'?: string
}

export function Picker({ value, onChange, options, id, className, 'aria-label': label }: PickerProps) {
  const item = (o: Option) => (
    <SelectItem key={o.value} value={o.value || EMPTY}>
      {o.label}
    </SelectItem>
  )
  const current = options.flatMap((o) => ('options' in o ? o.options : [o])).find((o) => o.value === value)
  return (
    <Select value={value || EMPTY} onValueChange={(v) => onChange(v === EMPTY ? '' : v)}>
      <SelectTrigger id={id} aria-label={label} className={cn('max-w-full bg-card', className)}>
        {/* Label diisi di sini agar sudah tampil di HTML dari server */}
        <SelectValue>{current?.label}</SelectValue>
      </SelectTrigger>
      <SelectContent position="popper" className="max-h-[min(22rem,var(--radix-select-content-available-height))]">
        {options.map((o) =>
          'options' in o ? (
            <SelectGroup key={o.label}>
              <SelectLabel>{o.label}</SelectLabel>
              {o.options.map(item)}
            </SelectGroup>
          ) : (
            item(o)
          ),
        )}
      </SelectContent>
    </Select>
  )
}
