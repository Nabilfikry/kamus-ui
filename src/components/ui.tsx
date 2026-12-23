'use client'
import type { ComponentProps } from 'react'
import { Bookmark, Search } from 'lucide-react'
import { buttonClass, type Size, type Variant } from '@/lib/button-class'
import { cn } from '@/lib/cn'
import { useT } from '@/lib/i18n'
import { useBookmarks } from '@/lib/storage'

export function Button({
  variant,
  size,
  className,
  ...props
}: ComponentProps<'button'> & { variant?: Variant; size?: Size }) {
  return <button type="button" className={cn(buttonClass(variant, size), className)} {...props} />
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
    <label className="flex h-10 w-full max-w-md items-center gap-2.5 rounded-full border border-input px-4 focus-within:border-ring">
      <Search className="size-4 shrink-0 text-muted-foreground" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={label}
        aria-label={label}
        className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
      />
    </label>
  )
}

export function Chip({ active, ...props }: ComponentProps<'button'> & { active: boolean }) {
  return <Button size="sm" variant={active ? 'primary' : 'secondary'} aria-pressed={active} {...props} />
}

/** Select bawaan browser. Daftarnya ikut bergaya di browser yang mendukung `appearance: base-select`. */
export function Select({ className, ...props }: ComponentProps<'select'>) {
  return <select className={cn('select', className)} {...props} />
}

export function Checkbox({ className, ...props }: Omit<ComponentProps<'input'>, 'type'>) {
  return <input type="checkbox" className={cn('checkbox', className)} {...props} />
}
