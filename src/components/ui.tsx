import type { ComponentProps } from 'react'
import { Bookmark, Search } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useBookmarks } from '@/lib/storage'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0'
const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/85',
  secondary: 'bg-muted hover:bg-accent',
  ghost: 'text-muted-foreground hover:bg-muted hover:text-foreground',
}
const sizes = { md: 'h-9 px-4', sm: 'h-8 px-3', icon: 'size-9' }

export const buttonClass = (variant: keyof typeof variants = 'primary', size: keyof typeof sizes = 'md') =>
  cn(base, variants[variant], sizes[size])

export function Button({
  variant,
  size,
  className,
  ...props
}: ComponentProps<'button'> & { variant?: keyof typeof variants; size?: keyof typeof sizes }) {
  return <button type="button" className={cn(buttonClass(variant, size), className)} {...props} />
}

type BookmarkProps = { id: string; name: string; kind?: 'bookmarks' | 'sources' }

export function BookmarkButton({ id, name, kind }: BookmarkProps) {
  const { slugs, toggle } = useBookmarks(kind)
  const saved = slugs.includes(id)
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-pressed={saved}
      aria-label={`Simpan ${name}`}
      title={saved ? 'Hapus dari tersimpan' : 'Simpan'}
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
