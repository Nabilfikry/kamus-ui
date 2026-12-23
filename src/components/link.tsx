'use client'
import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'
import { useLang } from '@/lib/i18n'
import { localPath } from '@/lib/lang'

type Props = Omit<ComponentProps<typeof NextLink>, 'href'> & { to: string }

/** Tautan dalam situs. `to` selalu alamat Indonesia; versi Inggrisnya dibuat otomatis. */
export const Link = ({ to, ...props }: Props) => <NextLink href={localPath(useLang(), to)} {...props} />

export function NavLink({ to, className, ...props }: Omit<Props, 'className'> & { className: string | ((active: boolean) => string) }) {
  const href = localPath(useLang(), to)
  const pathname = usePathname()
  const active = pathname === href || pathname.startsWith(`${href}/`)
  return (
    <NextLink href={href} aria-current={active ? 'page' : undefined} className={typeof className === 'function' ? className(active) : className} {...props} />
  )
}
