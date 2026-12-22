export const groups = [
  { id: 'antarmuka', label: 'Antarmuka' },
  { id: 'gerak', label: 'Gerak' },
  { id: 'visual', label: 'Visual' },
  { id: 'data', label: 'Data' },
  { id: 'dasar', label: 'Dasar' },
] as const

export const categories = [
  { id: 'komponen', group: 'antarmuka', label: 'Komponen', description: 'Bagian antarmuka yang dipakai berulang.' },
  { id: 'form', group: 'antarmuka', label: 'Form & Input', description: 'Cara pengguna memasukkan dan memilih data.' },
  { id: 'navbar', group: 'antarmuka', label: 'Navbar', description: 'Bentuk dan perilaku bilah navigasi utama.' },
  { id: 'navigasi', group: 'antarmuka', label: 'Navigasi', description: 'Cara pengguna berpindah tempat.' },
  { id: 'mobile', group: 'antarmuka', label: 'Pola Mobile', description: 'Pola dan gestur khas layar sentuh.' },
  { id: 'ai', group: 'antarmuka', label: 'Antarmuka AI', description: 'Pola untuk chat, agen, dan fitur generatif.' },
  { id: 'animasi', group: 'gerak', label: 'Dasar Motion', description: 'Teknik dan prinsip di balik gerakan.' },
  { id: 'transisi', group: 'gerak', label: 'Transisi', description: 'Perpindahan dari satu tampilan ke tampilan lain.' },
  { id: 'teks', group: 'gerak', label: 'Animasi Teks', description: 'Efek pada huruf, kata, dan angka.' },
  { id: 'scroll', group: 'gerak', label: 'Animasi Scroll', description: 'Gerakan yang mengikuti guliran halaman.' },
  { id: 'mikrointeraksi', group: 'gerak', label: 'Hover, Tombol & Kursor', description: 'Respons kecil terhadap tindakan pengguna.' },
  { id: 'loading', group: 'gerak', label: 'Loading & Feedback', description: 'Tanda bahwa sistem bekerja atau selesai.' },
  { id: 'tiga-d', group: 'visual', label: '3D', description: 'Adegan, efek, dan komponen tiga dimensi untuk web.' },
  { id: 'latar', group: 'visual', label: 'Latar & Shader', description: 'Pola dan efek di belakang konten.' },
  { id: 'gaya-visual', group: 'visual', label: 'Gaya Visual', description: 'Bahasa visual dan efek permukaan.' },
  { id: 'genre', group: 'visual', label: 'Genre Situs', description: 'Arah desain situs secara keseluruhan.' },
  { id: 'layout', group: 'visual', label: 'Layout', description: 'Cara menyusun konten di dalam ruang.' },
  { id: 'bagian', group: 'visual', label: 'Bagian Halaman', description: 'Blok penyusun halaman promosi.' },
  { id: 'chart', group: 'data', label: 'Chart', description: 'Bentuk visualisasi data dan kapan memakainya.' },
  { id: 'prinsip-desain', group: 'dasar', label: 'Prinsip Desain', description: 'Dasar menyusun tampilan yang mudah dibaca.' },
  { id: 'hukum-ux', group: 'dasar', label: 'Hukum UX', description: 'Pola perilaku pengguna yang memengaruhi desain.' },
  { id: 'aksesibilitas', group: 'dasar', label: 'Aksesibilitas', description: 'Agar antarmuka bisa dipakai semua orang.' },
  { id: 'library', group: 'dasar', label: 'Library', description: 'Pustaka frontend dan kapan memilihnya.' },
] as const

export type CategoryId = (typeof categories)[number]['id']
export const categoryIds = categories.map((c) => c.id)

/** Label untuk mencari topik lewat ciri-cirinya. */
export const facets = [
  { id: 'pemicu', label: 'Kapan terjadi', tags: ['scroll', 'hover', 'klik', 'geser', 'ketik', 'muncul', 'otomatis'] },
  { id: 'objek', label: 'Pada apa', tags: ['teks', 'tombol', 'kartu', 'gambar', 'ikon', 'menu', 'form', 'latar', 'halaman', 'data'] },
  { id: 'efek', label: 'Seperti apa', tags: ['bergerak', 'memudar', 'membesar', 'berubah-bentuk', 'berputar', 'menyala', '3d'] },
] as const
export const allTags: readonly string[] = facets.flatMap((f) => f.tags)

/** Data ringkas yang ikut di bundle utama. */
export interface Topic {
  slug: string
  category: CategoryId
  title: string
  tags: string[]
  hasDemo: boolean
  hasControls: boolean
  /** Demo mengisi seluruh area, bukan diletakkan di tengah. */
  full: boolean
}

/** Data untuk pencarian dan daftar, dimuat saat dibutuhkan. */
export interface TopicText {
  slug: string
  summary: string
  aliases: string[]
  keywords: string[]
  /** Nama versi serupa di library lain, supaya ikut ketemu di pencarian. */
  known: string[]
}

/** Isi frontmatter lengkap, dimuat bersama halaman topiknya. */
export interface TopicDetail {
  title: string
  summary: string
  aliases?: string[]
  keywords?: string[]
  tags?: string[]
  full?: boolean
  use: string[]
  avoid: string[]
  a11y?: string[]
  libraries?: string[]
  related?: string[]
  refs?: { label: string; url: string }[]
}

export const fields = [
  { id: 'html-web-api', label: 'HTML & Web API' },
  { id: 'css', label: 'CSS' },
  { id: 'javascript', label: 'JavaScript & TypeScript' },
  { id: 'framework', label: 'React & Framework' },
  { id: 'arsitektur', label: 'Rendering & Arsitektur' },
  { id: 'performa', label: 'Performa' },
  { id: 'alat', label: 'Alat, Tes & Rilis' },
  { id: 'jaringan', label: 'Jaringan & Keamanan' },
  { id: 'riset-ux', label: 'Riset & Proses UX' },
  { id: 'psikologi', label: 'Prinsip & Psikologi' },
  { id: 'tipografi-warna', label: 'Tipografi & Warna' },
  { id: 'design-system', label: 'Design System & Figma' },
  { id: 'a11y', label: 'Aksesibilitas' },
  { id: 'produk', label: 'Konten & Produk' },
] as const
export type FieldId = (typeof fields)[number]['id']

export interface Term {
  slug: string
  field: FieldId
  name: string
  aliases: string[]
  definition: string
  url?: string
  /** Istilah usang; isinya pengganti yang disarankan. */
  replacedBy?: string
  /** Namanya sama dengan sebuah topik, tetapi artinya berbeda. */
  homonym?: boolean
}

export const sourceKinds = [
  { id: 'komponen', label: 'Library komponen' },
  { id: 'animasi', label: 'Animasi & efek' },
  { id: '3d', label: '3D & shader' },
  { id: 'template', label: 'Template & builder' },
  { id: 'inspirasi', label: 'Inspirasi' },
  { id: 'chart', label: 'Chart & peta' },
  { id: 'aset', label: 'Ikon & aset' },
  { id: 'font-warna', label: 'Font & warna' },
  { id: 'design-system', label: 'Design system' },
  { id: 'belajar', label: 'Belajar' },
  { id: 'alat', label: 'Alat bantu' },
] as const
export type SourceKind = (typeof sourceKinds)[number]['id']

export interface Source {
  id: string
  name: string
  url: string
  kind: SourceKind
  /** Framework atau platform, misalnya React. */
  stack: string[]
  description: string
  /** Hanya diisi bila tertulis di situs resminya. */
  access?: ('open-source' | 'gratis' | 'berbayar')[]
}

/** Tautan ke komponen serupa di library lain, per slug topik. */
export type ExternalLinks = Record<string, { source: string; library?: string; label: string; url: string }[]>
