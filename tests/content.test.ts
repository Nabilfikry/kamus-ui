import { describe, expect, it } from 'vitest'
import { topics } from '@/lib/registry'
import data from '@/generated/links.json'
import { loadSearch } from '@/lib/search'
import { sourceKinds, fields, type ExternalLinks } from '@/lib/topic'

const links = data as ExternalLinks
const { searchSources, searchTerms, searchTopics, sources, terms } = await loadSearch('id')

const top3 = <T>(items: T[], id: (item: T) => string) => items.slice(0, 3).map(id)

describe('pencarian dari ciri-ciri', () => {
  it.each(`
kotak pesan di tengah layar yang menutup halaman = dialog
panel muncul dari bawah layar hp = bottom-sheet
menu titik tiga = dropdown-menu
menu klik kanan = context-menu
angka berjalan naik = count-up
papan bandara huruf berbalik = split-flap
teks diketik satu per satu = typewriter
huruf acak lalu jadi kalimat = scramble-text
teks rusak seperti tv = glitch-text
latar cahaya kutub = aurora
latar titik titik = dot-pattern
hujan kode hijau = matrix-rain
kartu miring mengikuti kursor = tilt-card
tombol menempel ke kursor = magnetic-button
garis cahaya mengelilingi kartu = border-beam
tombol tahan untuk menghapus = hold-to-confirm
menu garis tiga jadi silang = hamburger-morph
navbar hilang saat scroll = hide-on-scroll
navbar mengecil saat digulir = shrinking-navbar
navbar mengambang bulat = floating-pill-navbar
menu besar banyak kolom = mega-menu
menu memenuhi layar = fullscreen-menu
geser ke samping saat scroll = horizontal-scroll
kartu menumpuk saat scroll = stacking-cards
latar bergerak lebih lambat = parallax
video maju mengikuti scroll = image-sequence
garis kemajuan membaca = scroll-progress-circle
kerangka abu abu saat memuat = skeleton
lingkaran berputar loading = spinner-variants
kertas warna warni meledak = confetti
halaman dibalik seperti buku = page-curl
lingkaran membesar menutup layar = iris-wipe
gambar membesar pindah halaman = shared-element
diagram lingkaran = pie-chart
grafik saham harga buka tutup = candlestick-chart
jadwal proyek batang = gantt-chart
aliran energi antar kelompok = sankey-diagram
kotak hijau kontribusi github = calendar-heatmap
grafik kecil di dalam tabel = sparkline
corong penjualan = funnel-chart
jaring laba laba = radar-chart
peta warna per provinsi = choropleth-map
bola dunia berputar = globe
model 3d bisa diputar = orbit-controls
benda pecah jadi bagian = exploded-view
kain berkibar = cloth
dadu = dice-roll
geser kartu kiri kanan jodoh = swipe-cards
tarik ke bawah untuk segarkan = pull-to-refresh
cerita instagram = stories
menu bawah aplikasi = tab-bar
tombol bulat melayang = fab
kode otp enam digit = otp-input
isian tag = tag-input
pilih tanggal = date-picker
unggah file seret = file-upload
bintang penilaian = rating
tanda tangan = signature-pad
papan tugas = kanban
bandingkan gambar sebelum sesudah = image-compare
daftar harga paket = pricing-table
logo klien = logo-cloud
tanya jawab = faq-section
kolom chat ai = prompt-input
jawaban ai mengalir = streaming-text
langkah berpikir ai = reasoning-trace
warna neon kota malam = cyberpunk
gaya kertas tempel = scrapbook
situs mewah = luxury
efek kaca cair apple = liquid-glass
tiga kolom header footer = holy-grail
kisi otomatis = auto-fit-grid
layar terbagi dua = split-screen
ruang kosong = whitespace
roda warna = color-harmony
kartu stempel = goal-gradient
buta warna = color-blindness
fokus keluar dari dialog = focus-trap
Hyperspeed = light-trails
Lamp Effect = light-rays
Splash Cursor = click-spark
`.trim().split('\n').map((line) => line.split(' = ')))('"%s" menemukan %s', (query, slug) => {
    expect(top3(searchTopics(query), (t) => t.slug)).toContain(slug)
  })

  it.each([
    ['stale while revalidate', 'stale-while-revalidate'],
    ['lcp', 'lcp'],
    ['fungsi yang mengingat variabel', 'closure'],
    ['tooltip menempel css', 'anchor-positioning'],
    ['peta perjalanan pengguna', 'customer-journey-map'],
    ['jarak antar huruf', 'tracking'],
  ])('istilah "%s" menemukan %s', (query, slug) => {
    expect(top3(searchTerms(query), (t) => t.slug)).toContain(slug)
  })

  it.each([['motionsites', 'MotionSites'], ['uiverse', 'Uiverse'], ['mobbin', 'Mobbin'], ['shadcn', 'shadcn/ui']])('sumber "%s"', (query, name) => {
    expect(top3(searchSources(query), (s) => s.name.toLowerCase())).toContain(name.toLowerCase())
  })
})

describe('isi', () => {
  it('istilah terisi di semua bidang, dengan definisi yang ringkas', () => {
    expect(terms.length).toBeGreaterThanOrEqual(900)
    for (const { id } of fields) expect(terms.some((t) => t.field === id), id).toBe(true)
    for (const t of terms) expect(t.definition.length, t.name).toBeLessThan(260)
  })
  it('sumber dan topik memenuhi target', () => {
    expect(topics.length).toBeGreaterThanOrEqual(450)
    expect(sources.length).toBeGreaterThanOrEqual(500)
    for (const { id } of sourceKinds) expect(sources.some((s) => s.kind === id), id).toBe(true)
  })
  it('tautan ke library lain memakai https', () => {
    for (const link of Object.values(links).flat()) expect(link.url).toMatch(/^https:\/\//)
  })
})
