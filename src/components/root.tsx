import type { Metadata } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import type { Lang } from '@/lib/lang'
import { site } from '@/lib/site'
import { Providers } from './providers'
import '../index.css'

const sans = localFont({ src: '../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2', weight: '100 900', variable: '--font-geist' })
const mono = localFont({ src: '../../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2', weight: '100 900', variable: '--font-geist-mono' })

/** Dijalankan sebelum halaman digambar supaya tema terang tidak berkedip gelap. */
const theme = `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark')}catch{}`

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
}

export const Root = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <html lang={lang} className={`dark ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: theme }} />
    </head>
    <body>
      <Providers lang={lang}>{children}</Providers>
    </body>
  </html>
)
