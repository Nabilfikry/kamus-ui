import { notFound } from 'next/navigation'
import Admin from './admin'

export const metadata = { title: 'Admin · Kamus UI', robots: { index: false } }

export default function Layout() {
  // Penyimpanan lokal menulis berkas di server tanpa login, jadi hanya boleh di komputer sendiri.
  if (process.env.NODE_ENV === 'production') notFound()
  return (
    <html lang="id">
      <body>
        <Admin />
      </body>
    </html>
  )
}
