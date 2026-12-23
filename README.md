<img src="public/favicon.svg" alt="" width="72">

# Kamus UI

**[kamus-ui.navysaas.my.id](https://kamus-ui.navysaas.my.id)** · [English](https://kamus-ui.navysaas.my.id/en)

**Tahu bentuknya, lupa namanya?** Kamus UI membantu Anda menemukan nama komponen, animasi, chart, dan istilah frontend lewat ciri-cirinya. Lihat contohnya bergerak, atur nilainya, lalu salin kode atau prompt AI-nya.

Untuk frontend developer dan desainer UI/UX. Bahasa utamanya Indonesia, dengan versi [Inggris](https://kamus-ui.navysaas.my.id/en).

*Kamus UI is a UI/UX and frontend dictionary in Indonesian and English: describe what you saw, learn its name, try it live, then copy the code or an AI prompt.*

[![Beranda Kamus UI dengan kotak pencarian dan benda 3D dari huruf ASCII](public/landing-page.png)](https://kamus-ui.navysaas.my.id)

## Masalah yang diselesaikan

Library UI mudah dipakai kalau Anda sudah tahu apa yang dicari. Sering kali yang diingat hanya bentuknya: "tombol yang berubah jadi dialog", atau "bintik di latar yang menghindari kursor". Tanpa namanya, sulit mencari di Google, bertanya ke AI, atau menjelaskannya ke rekan tim.

Kamus UI mulai dari ciri-ciri itu, memberi tahu namanya, lalu mengantar Anda ke contoh, kode, dan library yang menyediakannya.

## Bedanya dengan library UI

Kamus UI bukan pengganti shadcn/ui, Magic UI, atau React Bits. Kamus UI adalah petanya.

| | Library UI pada umumnya | Kamus UI |
|---|---|---|
| Titik awal | Nama komponen | Ciri-ciri, nama lain, atau nama |
| Isi | Komponen buatan sendiri | Komponen, animasi, chart, gaya visual, prinsip, dan istilah |
| Penjelasan | Cara memasang dan daftar props | Cara kerja, kapan dipakai, kapan dihindari, dan aksesibilitas |
| Versi di tempat lain | Tidak dibahas | Ditautkan langsung ke halamannya |
| Cara memakai | Pasang paket atau salin kode | Salin kode atau prompt AI |

Kalau Anda butuh satu set komponen siap pakai dengan pembaruan versi, pakailah library UI. Bagian Sumber di Kamus UI membantu memilihnya.

## Tampilannya

Setiap topik dibuka dengan contoh yang bisa langsung dicoba, lengkap dengan kode, prompt AI, dan suaranya.

[![Halaman topik Multi-step Form dengan demo, tombol playground, dan tab kode](public/docs-1.png)](https://kamus-ui.navysaas.my.id/docs/multi-step-form)

Di bawahnya ada cara kerja, kapan dipakai dan dihindari, aksesibilitas, serta tautan ke versi di library lain.

[![Bagian penjelasan topik: cara kerja, kapan dipakai, aksesibilitas, dan library lain](public/docs-2.png)](https://kamus-ui.navysaas.my.id/docs/tree-view)

## Isinya

| Bagian | Jumlah | Kegunaan |
|---|---|---|
| Topik | 529 | Penjelasan komponen, animasi, 3D, chart, layout, gaya visual, dan prinsip UX. 524 di antaranya punya demo dan kode |
| Playground | 492 | Mengubah nilai demo. Kode dan alamat halamannya ikut berubah, jadi hasilnya bisa dibagikan |
| Istilah | 1.092 | Arti singkat istilah CSS, JavaScript, performa, riset UX, tipografi, dan lainnya |
| Sumber | 591 | Library, inspirasi, ikon, font, dan alat bantu, ditambah 614 registry shadcn |
| Efek suara | 52 | Suara untuk klik, geser, dan notifikasi. Bisa diunduh, atau disalin sebagai prompt dan kode |
| Prompt AI | – | Prompt untuk setiap topik, ditambah template untuk membuat, meninjau, dan memperbaiki antarmuka |

Demo bisa dilihat dalam ukuran HP, tablet, dan desktop. Situsnya punya tema gelap dan terang.

## Fokus

- **Nama dulu, kode kemudian.** Setiap topik mencatat nama lain dan kata yang biasa dipakai orang saat lupa namanya.
- **Bisa dicoba, bukan hanya dibaca.** Contoh berjalan langsung di halaman.
- **Ditulis sendiri.** Demo, definisi, prompt, dan suara dibuat untuk proyek ini. Karya library lain dicapai lewat tautan ke situs aslinya. Deskripsi registry berasal dari direktori resmi shadcn/ui.
- **Bisa dipakai semua orang.** Tiap topik memuat catatan aksesibilitas, dan animasi menghormati pengaturan pengurangan gerakan.
- **Kelengkapan yang diukur.** Isinya dibandingkan dengan daftar komponen shadcn/ui, Magic UI, Aceternity UI, React Bits, Component Gallery, pola ARIA APG, Data to Viz, dan Laws of UX. Yang sengaja dilewati dicatat alasannya.

## Batasannya

- Contoh kode memakai React dan Tailwind CSS. Untuk Vue, Svelte, atau HTML biasa, gunakan prompt AI-nya.
- Kamus UI tidak tersedia sebagai paket npm.
- Istilah jaringan tingkat rendah, kriptografi, dan backend belum banyak dibahas.
- Label gratis atau berbayar pada sumber bisa berubah. Periksa lagi di situs aslinya.

## Mengembangkan

Cara menjalankan proyek, menambah isi, dan deploy ada di [setup.md](setup.md).

Dibangun dengan Next.js, React, TypeScript, Tailwind CSS, Motion, dan Three.js.

## Lisensi

[MIT](LICENSE). Kode, isi, dan suara boleh dipakai, diubah, dan disebarkan, termasuk untuk keperluan komersial, selama pemberitahuan hak ciptanya disertakan. Situs dan library yang ditautkan punya lisensinya sendiri.

---

Made by **navysaas**
