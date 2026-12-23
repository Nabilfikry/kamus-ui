import type { ReactNode } from 'react'
import { Root, rootMetadata } from '@/components/root'

export const metadata = rootMetadata

export default function RootLayout({ children }: { children: ReactNode }) {
  return <Root lang="id">{children}</Root>
}
