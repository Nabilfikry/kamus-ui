import { buttonVariants } from '@/components/ui/button'

/** Nama varian lama dipetakan ke shadcn, supaya tautan bergaya tombol sama persis dengan tombolnya. */
const variants = { primary: 'default', secondary: 'secondary', ghost: 'ghost', outline: 'outline' } as const
const sizes = { md: 'default', sm: 'sm', icon: 'icon' } as const
export type Variant = keyof typeof variants
export type Size = keyof typeof sizes

export const buttonClass = (variant: Variant = 'primary', size: Size = 'md') => buttonVariants({ variant: variants[variant], size: sizes[size] })
