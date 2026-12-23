/** Alamat situs yang sudah online. Di Vercel terisi sendiri; untuk domain lain isi NEXT_PUBLIC_SITE_URL. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
const url = process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : 'http://localhost:3000')

export const site = {
  name: 'Kamus UI',
  repo: 'https://github.com/Nabilfikry/kamus-ui',
  url: url.replace(/\/$/, ''),
}
