export const groups = [
  { id: 'antarmuka', label: { id: 'Antarmuka', en: 'Interface' } },
  { id: 'gerak', label: { id: 'Gerak', en: 'Motion' } },
  { id: 'visual', label: { id: 'Visual', en: 'Visual' } },
  { id: 'data', label: { id: 'Data', en: 'Data' } },
  { id: 'dasar', label: { id: 'Dasar', en: 'Foundations' } },
] as const

export const categories = [
  { id: 'komponen', slug: 'components', group: 'antarmuka', label: { id: 'Komponen', en: 'Components' }, description: { id: 'Bagian antarmuka yang dipakai berulang.', en: 'Interface parts you use again and again.' } },
  { id: 'form', slug: 'forms', group: 'antarmuka', label: { id: 'Form & Input', en: 'Forms & Inputs' }, description: { id: 'Cara pengguna memasukkan dan memilih data.', en: 'Ways for people to enter and choose data.' } },
  { id: 'navbar', slug: 'navbars', group: 'antarmuka', label: { id: 'Navbar', en: 'Navbars' }, description: { id: 'Bentuk dan perilaku bilah navigasi utama.', en: 'Shapes and behaviors of the main navigation bar.' } },
  { id: 'navigasi', slug: 'navigation', group: 'antarmuka', label: { id: 'Navigasi', en: 'Navigation' }, description: { id: 'Cara pengguna berpindah tempat.', en: 'Ways for people to move around.' } },
  { id: 'mobile', slug: 'mobile-patterns', group: 'antarmuka', label: { id: 'Pola Mobile', en: 'Mobile Patterns' }, description: { id: 'Pola dan gestur khas layar sentuh.', en: 'Patterns and gestures made for touch screens.' } },
  { id: 'ai', slug: 'ai-interfaces', group: 'antarmuka', label: { id: 'Antarmuka AI', en: 'AI Interfaces' }, description: { id: 'Pola untuk chat, agen, dan fitur generatif.', en: 'Patterns for chat, agents, and generative features.' } },
  { id: 'animasi', slug: 'motion-basics', group: 'gerak', label: { id: 'Dasar Motion', en: 'Motion Basics' }, description: { id: 'Teknik dan prinsip di balik gerakan.', en: 'Techniques and principles behind movement.' } },
  { id: 'transisi', slug: 'transitions', group: 'gerak', label: { id: 'Transisi', en: 'Transitions' }, description: { id: 'Perpindahan dari satu tampilan ke tampilan lain.', en: 'Moving from one view to another.' } },
  { id: 'teks', slug: 'text-animations', group: 'gerak', label: { id: 'Animasi Teks', en: 'Text Animations' }, description: { id: 'Efek pada huruf, kata, dan angka.', en: 'Effects for letters, words, and numbers.' } },
  { id: 'scroll', slug: 'scroll-animations', group: 'gerak', label: { id: 'Animasi Scroll', en: 'Scroll Animations' }, description: { id: 'Gerakan yang mengikuti guliran halaman.', en: 'Movement that follows the page as it scrolls.' } },
  { id: 'mikrointeraksi', slug: 'hover-buttons-cursors', group: 'gerak', label: { id: 'Hover, Tombol & Kursor', en: 'Hover, Buttons & Cursors' }, description: { id: 'Respons kecil terhadap tindakan pengguna.', en: 'Small responses to what people do.' } },
  { id: 'loading', slug: 'loading-feedback', group: 'gerak', label: { id: 'Loading & Feedback', en: 'Loading & Feedback' }, description: { id: 'Tanda bahwa sistem bekerja atau selesai.', en: 'Signs that the system is working or done.' } },
  { id: 'tiga-d', slug: '3d', group: 'visual', label: { id: '3D', en: '3D' }, description: { id: 'Adegan, efek, dan komponen tiga dimensi untuk web.', en: 'Three-dimensional scenes, effects, and components for the web.' } },
  { id: 'latar', slug: 'backgrounds-shaders', group: 'visual', label: { id: 'Latar & Shader', en: 'Backgrounds & Shaders' }, description: { id: 'Pola dan efek di belakang konten.', en: 'Patterns and effects behind the content.' } },
  { id: 'gaya-visual', slug: 'visual-styles', group: 'visual', label: { id: 'Gaya Visual', en: 'Visual Styles' }, description: { id: 'Bahasa visual dan efek permukaan.', en: 'Visual languages and surface effects.' } },
  { id: 'genre', slug: 'website-genres', group: 'visual', label: { id: 'Genre Situs', en: 'Website Genres' }, description: { id: 'Arah desain situs secara keseluruhan.', en: 'Overall design directions for a website.' } },
  { id: 'layout', slug: 'layouts', group: 'visual', label: { id: 'Layout', en: 'Layouts' }, description: { id: 'Cara menyusun konten di dalam ruang.', en: 'Ways to arrange content in space.' } },
  { id: 'bagian', slug: 'page-sections', group: 'visual', label: { id: 'Bagian Halaman', en: 'Page Sections' }, description: { id: 'Blok penyusun halaman promosi.', en: 'Building blocks of a marketing page.' } },
  { id: 'chart', slug: 'charts', group: 'data', label: { id: 'Chart', en: 'Charts' }, description: { id: 'Bentuk visualisasi data dan kapan memakainya.', en: 'Types of data visualization and when to use them.' } },
  { id: 'prinsip-desain', slug: 'design-principles', group: 'dasar', label: { id: 'Prinsip Desain', en: 'Design Principles' }, description: { id: 'Dasar menyusun tampilan yang mudah dibaca.', en: 'The basics of layouts that are easy to read.' } },
  { id: 'hukum-ux', slug: 'laws-of-ux', group: 'dasar', label: { id: 'Hukum UX', en: 'Laws of UX' }, description: { id: 'Pola perilaku pengguna yang memengaruhi desain.', en: 'Patterns in human behavior that shape design.' } },
  { id: 'aksesibilitas', slug: 'accessibility', group: 'dasar', label: { id: 'Aksesibilitas', en: 'Accessibility' }, description: { id: 'Agar antarmuka bisa dipakai semua orang.', en: 'Making interfaces that everyone can use.' } },
  { id: 'library', slug: 'libraries', group: 'dasar', label: { id: 'Library', en: 'Libraries' }, description: { id: 'Pustaka frontend dan kapan memilihnya.', en: 'Frontend libraries and when to choose them.' } },
] as const

export type CategoryId = (typeof categories)[number]['id']
export const categoryIds = categories.map((c) => c.id)

/** Label untuk mencari topik lewat ciri-cirinya. */
export const facets = [
  { id: 'pemicu', label: { id: 'Kapan terjadi', en: 'When it happens' }, tags: ['scroll', 'hover', 'klik', 'geser', 'ketik', 'muncul', 'otomatis'] },
  { id: 'objek', label: { id: 'Pada apa', en: 'On what' }, tags: ['teks', 'tombol', 'kartu', 'gambar', 'ikon', 'menu', 'form', 'latar', 'halaman', 'data'] },
  { id: 'efek', label: { id: 'Seperti apa', en: 'What it does' }, tags: ['bergerak', 'memudar', 'membesar', 'berubah-bentuk', 'berputar', 'menyala', '3d'] },
] as const
/** Nama label dalam bahasa Inggris; idnya dipakai sebagai nama Indonesia. */
export const tagsEn: Record<string, string> = {
  klik: 'click', geser: 'drag', ketik: 'typing', muncul: 'on appear', otomatis: 'automatic', teks: 'text', tombol: 'button', kartu: 'card', gambar: 'image',
  ikon: 'icon', latar: 'background', halaman: 'page', bergerak: 'moving', memudar: 'fading', membesar: 'scaling', 'berubah-bentuk': 'morphing', berputar: 'rotating', menyala: 'glowing',
}
export const allTags: readonly string[] = facets.flatMap((f) => f.tags)

/** Data ringkas yang ikut di bundle utama. */
export interface Topic {
  slug: string
  category: CategoryId
  title: string
  /** Hanya diisi bila judul Inggrisnya berbeda. */
  titleEn?: string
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
  /** Paragraf "Cara kerja". */
  body: string[]
  refs?: { label: string; url: string }[]
}

export const trendStatuses = [
  { id: 'naik', label: { id: 'Sedang naik', en: 'Rising' } },
  { id: 'mapan', label: { id: 'Mapan', en: 'Established' } },
  { id: 'mereda', label: { id: 'Mulai mereda', en: 'Fading' } },
] as const

export interface Trend {
  name: string
  nameEn?: string
  status: (typeof trendStatuses)[number]['id']
  since?: string
  summary: string
  summaryEn: string
  topics?: string[]
  ref?: string
}

export const fields = [
  { id: 'html-web-api', label: { id: 'HTML & Web API', en: 'HTML & Web APIs' } },
  { id: 'css', label: { id: 'CSS', en: 'CSS' } },
  { id: 'javascript', label: { id: 'JavaScript & TypeScript', en: 'JavaScript & TypeScript' } },
  { id: 'framework', label: { id: 'React & Framework', en: 'React & Frameworks' } },
  { id: 'arsitektur', label: { id: 'Rendering & Arsitektur', en: 'Rendering & Architecture' } },
  { id: 'performa', label: { id: 'Performa', en: 'Performance' } },
  { id: 'alat', label: { id: 'Alat, Tes & Rilis', en: 'Tools, Testing & Release' } },
  { id: 'jaringan', label: { id: 'Jaringan & Keamanan', en: 'Networking & Security' } },
  { id: 'riset-ux', label: { id: 'Riset & Proses UX', en: 'UX Research & Process' } },
  { id: 'psikologi', label: { id: 'Prinsip & Psikologi', en: 'Principles & Psychology' } },
  { id: 'tipografi-warna', label: { id: 'Tipografi & Warna', en: 'Typography & Color' } },
  { id: 'design-system', label: { id: 'Design System & Figma', en: 'Design Systems & Figma' } },
  { id: 'a11y', label: { id: 'Aksesibilitas', en: 'Accessibility' } },
  { id: 'produk', label: { id: 'Konten & Produk', en: 'Content & Product' } },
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
  { id: 'komponen', label: { id: 'Library komponen', en: 'Component libraries' } },
  { id: 'animasi', label: { id: 'Animasi & efek', en: 'Animation & effects' } },
  { id: '3d', label: { id: '3D & shader', en: '3D & shaders' } },
  { id: 'template', label: { id: 'Template & builder', en: 'Templates & builders' } },
  { id: 'inspirasi', label: { id: 'Inspirasi', en: 'Inspiration' } },
  { id: 'chart', label: { id: 'Chart & peta', en: 'Charts & maps' } },
  { id: 'aset', label: { id: 'Ikon & aset', en: 'Icons & assets' } },
  { id: 'font-warna', label: { id: 'Font & warna', en: 'Fonts & color' } },
  { id: 'design-system', label: { id: 'Design system', en: 'Design systems' } },
  { id: 'belajar', label: { id: 'Belajar', en: 'Learning' } },
  { id: 'alat', label: { id: 'Alat bantu', en: 'Tools' } },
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
