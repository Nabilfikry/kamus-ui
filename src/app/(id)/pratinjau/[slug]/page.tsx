import type { Metadata } from 'next'
import { previewRoute } from '@/views/client-routes'

export const { generateStaticParams } = previewRoute
export const dynamicParams = false
export const metadata: Metadata = { title: 'Kamus UI', robots: { index: false } }
export default previewRoute.Page
