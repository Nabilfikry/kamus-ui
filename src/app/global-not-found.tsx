import type { Metadata } from 'next'
import { Root } from '@/components/root'
import { NotFoundAnyLang } from '@/views/not-found'

export const metadata: Metadata = { title: '404 · Kamus UI', icons: '/favicon.svg' }

export default function GlobalNotFound() {
  return (
    <Root lang="id">
      <NotFoundAnyLang />
    </Root>
  )
}
