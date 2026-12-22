# Setup Kamus UI

Panduan menjalankan, mengubah, dan merilis proyek ini. Untuk mengenal Kamus UI, baca [README.md](README.md).

## Yang dibutuhkan

- Node.js 22.22 atau lebih baru
- npm

Tidak ada database, akun layanan, atau environment variable.

## Menjalankan

```bash
git clone https://github.com/Nabilfikry/kamus-ui.git
cd kamus-ui
npm install
npm run dev
```

Buka http://localhost:5173. Kalau port itu sedang dipakai, Vite memilih port lain dan menampilkan alamatnya di terminal.

## Perintah

| Perintah | Kegunaan |
|---|---|
| `npm run dev` | Menjalankan di komputer sendiri |
| `npm test` | Menguji pencarian, isi, URL playground, suara, dan kode yang disalin |
| `npm run build` | Memeriksa tipe lalu membuat versi produksi di `dist/` |
| `npm run preview` | Melihat hasil build |
| `npm run check:coverage` | Membandingkan isi dengan daftar rujukan. Tambahkan `-- --semua` untuk rinciannya |
| `npm run sync:registries` | Memperbarui daftar registry shadcn |

Sebelum mengirim perubahan, jalankan `npm test` dan `npm run build`.

## Susunan folder

| Lokasi | Isi |
|---|---|
| `src/content/` | Semua topik, istilah, sumber, tautan, dan prompt |
| `src/pages/` | Halaman |
| `src/components/` | Komponen bersama, termasuk header, pencarian, dan panel kode |
| `src/lib/` | Pencarian, playground, prompt, suara, dan penyimpanan di browser |
| `src/hero/` | Hiasan 3D di beranda |
| `plugins/topic-registry.ts` | Membaca dan memeriksa isi, lalu membuat HTML tiap topik dan istilah saat build |
| `scripts/` | Pemeriksa kelengkapan dan pembaru registry |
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
| Istilah | `src/content/istilah/<bidang>.yaml` |
| Sumber | `src/content/sumber/<jenis>.yaml` |
| Tautan ke komponen di library lain | `src/content/tautan.yaml` |
| Template prompt AI | `src/content/prompts.ts` |
| Efek suara | `src/lib/sounds.ts`, dan pemakaiannya per topik di `src/lib/topic-sounds.ts` |

Semua suara dibuat dengan Web Audio dari resep di `sounds.ts`, jadi tidak ada berkas audio dari pihak lain. Pengunjung bisa mematikannya lewat ikon pengeras suara di atas.

Kategori diatur di `src/lib/topic.ts`, nama situs dan tautan GitHub di `src/lib/site.ts`, dan warna di `src/index.css`.

## Hiasan 3D di beranda

Kodenya ada di `src/hero/`: `shapes.ts` berisi bentuk dan tempat tiap benda, `physics.ts` tumbukan dan tarikannya, dan `scene.ts` pengubah gambar 3D menjadi huruf ASCII. Animasinya berhenti saat di luar layar dan diam bila pengguna mengurangi gerakan.

Benda tanpa nilai `narrow` di `shapes.ts` tidak ditampilkan di layar sempit.

## Bila ada masalah

| Gejala | Penyebab dan solusi |
|---|---|
| Build gagal dengan pesan "Isi bermasalah" | Ada topik, istilah, sumber, atau tautan yang tidak lengkap. Pesannya menyebutkan berkas dan field-nya |
| `check:coverage` gagal membaca berkas `.ts` | Versi Node.js terlalu lama. Pakai 22.22 atau lebih baru |
| Hiasan 3D tidak muncul | WebGL mati atau tidak didukung. Bagian lain beranda tetap berfungsi |

## Deploy ke Vercel

Impor repositori ini di Vercel. Pengaturannya sudah ada di `vercel.json`, dan tidak ada environment variable yang dibutuhkan.
