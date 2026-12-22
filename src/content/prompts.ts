import type { PromptTemplate } from '@/lib/prompt'

const finish = 'Baca dulu kode yang terkait. Ikuti pola, token, dan komponen yang sudah ada. Setelah selesai, sebutkan file yang berubah dan cara mengujinya.'

export default [
  {
    group: 'Membuat',
    title: 'Landing page',
    description: 'Halaman promosi dari nol, dengan arah visual yang jelas.',
    text: `Buat landing page untuk {{nama produk}} memakai {{teknologi}}.

Produknya: {{apa yang dilakukan produk ini}}
Pengunjung utama: {{siapa pengunjungnya}}
Satu tindakan yang diharapkan: {{tindakan utama}}
Arah visual: {{gaya, warna, dan contoh situs yang disukai}}

Sebelum menulis kode, usulkan urutan bagian halaman dan alasan tiap bagian ada. Hapus bagian yang tidak membantu pengunjung mengambil keputusan.

Syarat:
- Judul utama menyebut manfaat yang spesifik, bukan slogan umum.
- Hanya satu tombol utama di setiap layar.
- Jangan mengarang testimoni, angka, atau logo pelanggan. Tandai tempatnya dengan [isi].
- Rapi di 375 px sampai 1440 px, tanpa gulir mendatar.
- Kontras teks memenuhi WCAG AA, dan semua bisa dipakai dengan keyboard.
- Gambar punya ukuran tetap agar tata letak tidak bergeser.`,
  },
  {
    group: 'Membuat',
    title: 'Dashboard',
    description: 'Tampilan data yang menjawab pertanyaan, bukan sekadar kumpulan grafik.',
    text: `Rancang dan buat dashboard {{nama dashboard}} memakai {{teknologi}}.

Penggunanya: {{peran pengguna}}
Pertanyaan yang harus terjawab dalam 5 detik: {{pertanyaan utama}}
Data yang tersedia: {{daftar data dan bentuknya}}

Untuk setiap grafik, jelaskan pertanyaan yang dijawab dan mengapa bentuk itu dipilih. Buang grafik yang tidak menjawab apa pun.

Syarat:
- Angka terpenting tampil lebih dulu, lengkap dengan pembandingnya.
- Sediakan keadaan memuat, kosong, dan gagal.
- Warna seri konsisten di semua grafik dan bukan satu-satunya pembeda.
- Sumbu nilai batang dimulai dari nol, dan satuan selalu tertulis.
- Tabel dan filter tetap bisa dipakai di HP.`,
  },
  {
    group: 'Membuat',
    title: 'Komponen yang bisa dipakai ulang',
    description: 'Komponen dengan API kecil dan semua keadaannya.',
    text: `Buat komponen {{nama komponen}} memakai {{teknologi}}.

Dipakai untuk: {{kebutuhan}}
Varian yang benar-benar dibutuhkan: {{varian}}

Periksa dulu apakah proyek sudah punya komponen serupa atau primitif yang bisa dipakai.

Syarat:
- Props sesedikit mungkin, dengan nilai awal yang masuk akal.
- Tangani keadaan hover, fokus, aktif, nonaktif, memuat, dan gagal bila relevan.
- Ikuti pola keyboard dan atribut ARIA dari WAI-ARIA APG.
- Teks panjang dan isi kosong tidak merusak tampilan.
- Sertakan satu contoh pemakaian dan tes untuk perilaku terpentingnya.

${finish}`,
  },
  {
    group: 'Membuat',
    title: 'Form',
    description: 'Form yang singkat, dengan validasi yang membantu.',
    text: `Buat form {{tujuan form}} memakai {{teknologi}}.

Data yang dibutuhkan: {{daftar isian}}
Yang terjadi setelah dikirim: {{hasil}}

Tantang dulu setiap isian: apakah perlu sekarang, bisa diisi otomatis, atau bisa ditanyakan nanti?

Syarat:
- Label selalu terlihat. Placeholder bukan pengganti label.
- Validasi setelah pengguna meninggalkan isian, bukan pada huruf pertama.
- Pesan error menyebut masalah dan cara memperbaikinya, serta terhubung lewat aria-describedby.
- Pakai type, inputmode, dan autocomplete yang tepat.
- Isian tidak hilang bila pengiriman gagal, dan tombol tidak bisa terkirim dua kali.

${finish}`,
  },
  {
    group: 'Membuat',
    title: 'Animasi atau transisi',
    description: 'Gerakan yang punya tujuan dan tetap ringan.',
    text: `Tambahkan animasi {{nama atau gambaran animasi}} pada {{elemen}} memakai {{teknologi animasi}}.

Pemicunya: {{scroll, hover, klik, atau saat muncul}}
Tujuannya: {{apa yang harus dipahami pengguna dari gerakan ini}}

Syarat:
- Animasikan transform dan opacity bila memungkinkan.
- Respons terhadap tindakan pengguna selesai dalam sekitar 200 sampai 300 ms.
- Animasi bisa terputus di tengah jalan tanpa melompat.
- Pada prefers-reduced-motion, ganti dengan perubahan langsung atau pudar singkat.
- Isi tetap terbaca bila JavaScript gagal dimuat.
- Bersihkan listener dan observer saat komponen dilepas.

Jelaskan nilai durasi dan easing yang dipilih supaya mudah saya ubah.`,
  },
  {
    group: 'Memperbaiki',
    title: 'Desain ulang halaman',
    description: 'Memperbaiki tampilan tanpa mengubah fungsinya.',
    text: `Perbaiki tampilan {{halaman}} tanpa mengubah fungsinya.

Masalah yang terasa: {{keluhan}}
Kesan yang diinginkan: {{tiga kata sifat}}
Yang tidak boleh berubah: {{batasan}}

Langkah:
1. Lihat halaman yang berjalan di HP dan desktop.
2. Tulis masalahnya, urut dari yang paling mengganggu: hierarki, jarak, tipografi, warna, lalu detail.
3. Perbaiki sesuai urutan itu dengan perubahan sekecil mungkin.
4. Bandingkan sebelum dan sesudah.

Hindari hiasan tanpa fungsi: gradien acak, bayangan berlebihan, lencana kosong, dan ikon di setiap judul.`,
  },
  {
    group: 'Memperbaiki',
    title: 'Tampilan mobile',
    description: 'Menyesuaikan halaman desktop untuk layar kecil.',
    text: `Buat {{halaman}} nyaman dipakai di HP.

Tugas terpenting pengguna di HP: {{tugas utama}}

Periksa pada lebar 320, 375, dan 768 px:
- Tidak ada gulir mendatar atau teks terpotong.
- Area sentuh minimal 44 x 44 px dan tidak berdempetan.
- Tindakan utama mudah dijangkau ibu jari.
- Input memakai teks minimal 16 px agar iOS tidak memperbesar halaman.
- Fungsi yang hanya muncul saat hover punya cara lain.
- Isi tidak tertutup notch, bilah bawah, atau keyboard.

Utamakan tata letak yang luwes dan container query sebelum menambah breakpoint.`,
  },
  {
    group: 'Memperbaiki',
    title: 'Performa halaman',
    description: 'Mencari penyebab lambat berdasarkan pengukuran.',
    text: `Percepat {{halaman atau URL}}.

Gejalanya: {{yang terasa lambat}}

Ukur dulu, jangan menebak:
1. Catat LCP, INP, CLS, dan ukuran JavaScript saat ini, beserta kondisi pengujiannya.
2. Temukan penyebab terbesar dan tunjukkan buktinya.
3. Perbaiki satu penyebab, lalu ukur lagi dengan kondisi yang sama.
4. Berhenti ketika targetnya tercapai: {{target}}.

Laporkan angka sebelum dan sesudah. Sebutkan juga perbaikan yang ternyata tidak berpengaruh.`,
  },
  {
    group: 'Memperbaiki',
    title: 'Mode gelap',
    description: 'Tema gelap lewat token, bukan sekadar membalik warna.',
    text: `Tambahkan mode gelap ke {{proyek}} yang memakai {{teknologi}}.

Syarat:
- Pakai token semantik seperti background, foreground, muted, dan border. Jangan menulis warna langsung di komponen.
- Bedakan permukaan dengan kecerahan, bukan bayangan.
- Periksa ulang kontras teks, ikon, garis, fokus, dan grafik di kedua tema.
- Ikuti pengaturan sistem, simpan pilihan pengguna, dan cegah kedipan tema saat halaman dimuat.
- Atur color-scheme agar scrollbar dan input bawaan ikut berubah.

${finish}`,
  },
  {
    group: 'Meninjau',
    title: 'Audit aksesibilitas',
    description: 'Temuan yang bisa ditindaklanjuti, berdasarkan WCAG.',
    text: `Audit aksesibilitas {{halaman atau alur}} terhadap WCAG 2.2 level AA.

Periksa: struktur heading dan landmark, nama setiap kontrol, urutan dan jebakan fokus, keyboard, kontras, zoom 200%, gerakan, pesan error, serta pengumuman perubahan isi.

Untuk setiap temuan, tulis:
- Lokasi dan kriteria WCAG
- Siapa yang terdampak dan apa yang gagal dilakukan
- Perbaikan paling sederhana, dengan kode

Urutkan dari yang menghalangi tugas. Pisahkan yang sudah Anda uji dari yang masih perlu diuji dengan pembaca layar. Jangan mengubah kode sebelum saya setuju.`,
  },
  {
    group: 'Meninjau',
    title: 'Kritik desain',
    description: 'Masukan jujur untuk tangkapan layar atau halaman.',
    text: `Beri kritik desain untuk {{halaman atau gambar terlampir}}.

Penggunanya: {{pengguna}}
Tujuan layar ini: {{tujuan}}

Jawab berurutan:
1. Apa yang pertama kali terlihat? Apakah itu yang seharusnya?
2. Apa yang membuat pengguna ragu atau berhenti?
3. Bagian mana yang bisa dihapus?
4. Apa tiga perbaikan dengan dampak terbesar?

Kaitkan setiap pendapat dengan tujuan pengguna. Bedakan masalah nyata dari selera, dan sebutkan juga yang sudah baik agar tidak ikut diubah.`,
  },
  {
    group: 'Meninjau',
    title: 'Tinjau teks antarmuka',
    description: 'Tombol, pesan error, dan keadaan kosong yang jelas.',
    text: `Tinjau semua teks antarmuka di {{halaman atau fitur}}.

Pembacanya: {{pengguna}}
Nada bicara: {{nada merek}}

Syarat:
- Tombol menyebut hasilnya, misalnya "Simpan perubahan", bukan "OK".
- Pesan error menjelaskan apa yang terjadi dan langkah berikutnya, tanpa menyalahkan pengguna.
- Keadaan kosong menjelaskan apa yang akan muncul dan cara memulainya.
- Satu hal selalu memakai satu istilah yang sama.
- Hapus kata yang tidak menambah arti.

Tampilkan hasilnya dalam tabel: teks lama, teks baru, alasan.`,
  },
  {
    group: 'Merencanakan',
    title: 'Design token',
    description: 'Dasar warna, jarak, dan tipografi yang konsisten.',
    text: `Susun design token untuk {{produk}} dengan {{teknologi}}.

Warna merek: {{warna}}
Kesan merek: {{kesan}}

Buat dua lapis: token dasar (nilai mentah) dan token semantik (peran). Komponen hanya memakai token semantik.

Cakup warna untuk tema terang dan gelap, tipografi, jarak, radius, bayangan, durasi, dan easing. Mulai dari yang benar-benar dipakai.

Sertakan rasio kontras setiap pasangan teks dan latar, lalu tunjukkan contoh pada tombol, kartu, dan input.`,
  },
  {
    group: 'Merencanakan',
    title: 'Alur pengguna',
    description: 'Memetakan langkah dan keadaan sebelum membuat layar.',
    text: `Petakan alur {{tugas pengguna}} di {{produk}}.

Pengguna memulai dari: {{titik awal}}
Dianggap berhasil bila: {{hasil}}

Untuk setiap langkah, tulis tujuan pengguna, informasi yang dibutuhkan, keputusan yang diambil, dan hal yang bisa gagal.

Lalu:
1. Gabungkan atau hapus langkah yang tidak perlu.
2. Daftar semua keadaan: awal, memuat, kosong, sebagian, gagal, dan berhasil.
3. Tandai asumsi yang perlu diuji ke pengguna.

Gambarkan alurnya sebagai diagram Mermaid. Belum perlu membuat tampilan.`,
  },
  {
    group: 'Merencanakan',
    title: 'Mencari nama efek',
    description: 'Untuk efek yang pernah dilihat tetapi tidak tahu namanya.',
    text: `Saya mencari nama sebuah efek atau pola antarmuka.

Yang saya lihat: {{gambarkan gerak dan bentuknya}}
Terjadi ketika: {{pemicunya}}
Pernah saya lihat di: {{situs atau aplikasi}}

Sebutkan sampai lima kemungkinan nama dari yang paling cocok. Untuk masing-masing, jelaskan ciri pembedanya, nama lain dalam bahasa Inggris, dan kata kunci untuk mencari contohnya. Bila ada dua efek yang digabung, sebutkan keduanya.`,
  },
] satisfies PromptTemplate[]
