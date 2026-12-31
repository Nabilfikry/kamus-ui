# Setup Kamus UI

Panduan menjalankan, mengubah, dan merilis proyek ini. Untuk mengenal Kamus UI, baca [README.md](README.md).

## Yang dibutuhkan

- Node.js 22.18 atau lebih baru
- npm

Tidak ada database atau akun layanan. Environment variable hanya diperlukan saat situs dionlinekan.

## Menjalankan

```bash
git clone https://github.com/Nabilfikry/kamus-ui.git
cd kamus-ui
npm install
npm run dev
```

Buka http://localhost:3000. Versi Inggris ada di http://localhost:3000/en.

## Perintah

| Perintah | Kegunaan |
|---|---|
| `npm run dev` | Menjalankan di komputer sendiri |
| `npm test` | Menguji pencarian, isi, alamat dua bahasa, URL playground, suara, dan kode yang disalin |
| `npm run build` | Memeriksa isi dan tipe, lalu membuat semua halaman sebagai HTML |
| `npm start` | Melihat hasil build |
| `npm run content` | Membuat ulang data dari `src/content/`. Sudah berjalan otomatis sebelum perintah di atas, kecuali `npm start` |
| `npm run check:coverage` | Membandingkan isi dengan daftar rujukan. Tambahkan `-- --semua` untuk rinciannya |
| `npm run sync:registries` | Memperbarui daftar registry shadcn |

Sebelum mengirim perubahan, jalankan `npm test` dan `npm run build`.

## Mengelola isi lewat panel admin

Jalankan `npm run dev`, lalu buka http://localhost:3000/keystatic. Panel ini (Keystatic) mengubah topik, istilah, sumber, dan tren desain langsung di `src/content/`. Setelah menyimpan, periksa dengan `npm test`, lalu commit seperti biasa.

- Panel hanya hidup di komputer sendiri. Di build production alamatnya menjawab 404.
- Teks Inggris diisi di bagian **English** pada entri yang sama. Jumlah butir "Cocok untuk", "Hindari ketika", dan "Aksesibilitas" harus sama.
- Demo (`demo.tsx`) tetap ditulis di editor. Menghapus atau mengganti slug topik lewat panel tidak ikut memindahkan `demo.tsx`; urus berkas itu sendiri.
- Kolom baru di konten harus ditambahkan juga di `keystatic.config.ts`.

## Memperbarui tren desain

Buka **Tren desain** di panel admin (atau `src/content/tren.yaml`). Tambahkan tren, pilih statusnya (naik, mapan, mereda), kaitkan dengan slug topik, lalu ubah tanggal **Terakhir diperbarui**. Halamannya ada di `/tren` dan `/en/trends`.

## Susunan folder

| Lokasi | Isi |
|---|---|
| `src/content/` | Semua topik, istilah, sumber, tautan, dan prompt |
| `src/content/en/` | Terjemahan teks demo, prompt, dan nama framework. Terjemahan topik, istilah, dan sumber ada di berkasnya masing-masing |
| `src/app/` | Alamat halaman. `(id)` untuk Indonesia, `en` untuk Inggris |
| `src/views/` | Isi halaman, dipakai kedua bahasa |
| `src/components/` | Komponen bersama, termasuk header, pencarian, dan panel kode |
| `src/lib/` | Pencarian, playground, prompt, suara, dan penyimpanan di browser |
| `src/hero/` | Hiasan 3D di beranda |
| `src/lib/read-content.ts` | Membaca dan memeriksa isi |
| `src/lib/seo.tsx` | Judul, deskripsi, tautan antarbahasa, dan data terstruktur |
| `src/generated/` | Dibuat otomatis, jangan diubah |
| `scripts/` | Pembuat data, pemeriksa kelengkapan, dan pembaru registry |
| `tests/` | Tes otomatis |

## Menambah topik

Buat satu folder di `src/content/<kategori>/<slug>/`. Topik langsung muncul di dokumentasi, pencarian, dan galeri.

1. **`index.mdx`** (wajib). Salin frontmatter dari topik lain. Semua field wajib ada, tetapi daftarnya boleh kosong (`[]`). Isi di bawahnya menjadi bagian "Cara kerja".
2. **`demo.tsx`** (opsional). Ekspor default berupa komponen React.
3. **Playground** (opsional). Tambahkan `export const controls` di baris **paling bawah** `demo.tsx`. Nama tiap kontrol harus sama dengan nama prop, dan nilai awalnya harus sama dengan nilai default prop.

```tsx
import type { Controls } from '@/lib/controls'

export default function Contoh({ size = 40 }) {
  return <div className="bg-primary" style={{ width: size, height: size }} />
}

export const controls = {
  size: { type: 'range', label: 'Ukuran', min: 20, max: 100, step: 5, default: 40, unit: ' px' },
} satisfies Controls
```

Jenis kontrol: `range`, `select`, `toggle`, `color`. Kode yang tampil di web berasal dari `demo.tsx` itu sendiri tanpa blok `controls`.

Kata di `keywords` menentukan apakah topik bisa ditemukan lewat ciri-cirinya, jadi tulis seperti orang yang lupa namanya. Topik yang tidak lengkap membuat build gagal dengan pesan yang menyebutkan masalahnya.

## Menambah isi lain

| Isi | Berkas |
|---|---|
| Istilah | `src/content/istilah/<bidang>.yaml`, di bawah `items:` |
| Sumber | `src/content/sumber/<jenis>.yaml`, di bawah `items:` |
| Tautan ke komponen di library lain | `src/content/tautan.yaml` |
| Template prompt AI | `src/content/prompts.ts` |
| Efek suara | `src/lib/sounds.ts`, dan pemakaiannya per topik di `src/lib/topic-sounds.ts` |

Semua suara dibuat dengan Web Audio dari resep di `sounds.ts`, jadi tidak ada berkas audio dari pihak lain. Pengunjung bisa mematikannya lewat ikon pengeras suara di atas.

Kategori diatur di `src/lib/topic.ts`, nama situs dan tautan GitHub di `src/lib/site.ts`, dan warna di `src/index.css`.

## Menerjemahkan ke Inggris

Setiap isi baru perlu terjemahannya. Tanpa itu build gagal dan menyebutkan yang belum ada.

| Isi | Berkas |
|---|---|
| Topik | blok `en` di frontmatter `index.mdx` |
| Istilah | kolom `en` pada tiap istilah di `src/content/istilah/<bidang>.yaml` |
| Deskripsi sumber | kolom `descriptionEn` di `src/content/sumber/<jenis>.yaml` |
| Teks di dalam demo | `src/content/en/demo.yaml` |
| Template prompt AI | `src/content/en/prompts.ts` |
| Tombol dan label situs | Langsung di komponennya, `t('Galeri', 'Gallery')` |

Teks demo yang tidak ada di `demo.yaml` dibiarkan apa adanya dan tidak menggagalkan build, jadi periksa demo barunya di `/en`. Untuk terjemahan yang hanya berlaku di satu demo, tulis kuncinya sebagai `"slug: teks"`.

Selagi menulis, jalankan `DRAFT=1 npm run dev` agar terjemahan yang belum ada tidak menghentikan server. Bagian itu tampil dalam bahasa Indonesia.

## Hiasan 3D di beranda

Kodenya ada di `src/hero/`: `shapes.ts` berisi bentuk dan tempat tiap benda, `physics.ts` tumbukan dan tarikannya, dan `scene.ts` pengubah gambar 3D menjadi huruf ASCII. Animasinya berhenti saat di luar layar dan diam bila pengguna mengurangi gerakan.

Benda tanpa nilai `narrow` di `shapes.ts` tidak ditampilkan di layar sempit.

## Bila ada masalah

| Gejala | Penyebab dan solusi |
|---|---|
| Build gagal dengan pesan "Isi bermasalah" | Ada topik, istilah, sumber, atau tautan yang tidak lengkap. Pesannya menyebutkan berkas dan field-nya |
| Perintah gagal membaca berkas `.ts` | Versi Node.js terlalu lama. Pakai 22.18 atau lebih baru |
| `@/generated/...` tidak ditemukan | Jalankan `npm run content` |
| Hiasan 3D tidak muncul | WebGL mati atau tidak didukung. Bagian lain beranda tetap berfungsi |

## Deploy ke Vercel

1. Impor repositori ini di Vercel. Next.js dikenali otomatis.
2. Isi environment variable bila perlu, lalu deploy ulang supaya nilainya terpakai.

| Variable | Kapan diisi |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Alamat resmi situs, misalnya `https://kamus-ui.example`. Wajib di luar Vercel. Di Vercel, alamat produksinya terbaca sendiri |
| `GOOGLE_SITE_VERIFICATION` | Kode verifikasi dari Google Search Console |

Alamat ini dipakai di canonical, sitemap, dan tautan antarbahasa. Kalau salah, Google mengindeks alamat yang salah.

## Mendaftarkan ke Google Search Console

Lakukan setelah situs online di alamat tetapnya.

1. Buka [Google Search Console](https://search.google.com/search-console) dan tambahkan properti **Awalan URL** dengan alamat situs.
2. Pilih verifikasi **Tag HTML**. Salin hanya nilai `content`-nya ke `GOOGLE_SITE_VERIFICATION`, deploy ulang, lalu tekan **Verifikasi**.
3. Di menu **Peta Situs**, kirim `sitemap.xml`.
4. Di **Inspeksi URL**, masukkan beranda, `/docs`, `/galeri`, dan `/istilah`, lalu tekan **Minta pengindeksan**.
5. Setelah beberapa hari, buka laporan **Halaman** untuk melihat yang belum terindeks dan alasannya.

Yang sudah disiapkan di kode: HTML lengkap untuk tiap halaman, judul dan deskripsi sendiri, canonical, hreflang Indonesia dan Inggris, data terstruktur, `sitemap.xml`, `robots.txt`, dan gambar pratinjau.

Itu semua membantu Google memahami situs, tetapi tidak menjamin peringkat. Yang paling berpengaruh setelahnya:

- Tautan dari situs lain, misalnya tulisan blog, komunitas, dan profil GitHub.
- Isi topik yang makin dalam. Pakai laporan **Performa** untuk melihat kata yang dicari orang, lalu lengkapi halaman yang muncul di posisi 5 sampai 20.
- Halaman istilah yang pendek mungkin tidak semuanya diindeks. Tambahkan contoh pada istilah yang sering dicari.
