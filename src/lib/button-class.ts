import { cn } from './cn'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0'
const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/85',
  secondary: 'bg-muted hover:bg-accent',
  ghost: 'text-muted-foreground hover:bg-muted hover:text-foreground',
}
const sizes = { md: 'h-9 px-4', sm: 'h-8 px-3', icon: 'size-9' }
export type Variant = keyof typeof variants
export type Size = keyof typeof sizes

export const buttonClass = (variant: Variant = 'primary', size: Size = 'md') => cn(base, variants[variant], sizes[size])
