import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

export default (): MetadataRoute.Robots => ({ rules: { userAgent: '*', allow: '/' }, sitemap: `${site.url}/sitemap.xml` })
