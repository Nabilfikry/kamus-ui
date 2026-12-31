/**
 * Mengubah kalimat bercerita ("yang muter-muter pas loading") menjadi kata yang dikenali indeks.
 * Tanpa AI: kata santai dibakukan, imbuhan dilepas, lalu ditambah padanan.
 */
import type { Lang } from './lang'

const words = (text: string) => new Set(text.split(' '))

const stopwords: Record<Lang, Set<string>> = {
  id: words(
    'yang dan di ke dari untuk pada saat jadi menjadi dengan atau ini itu kalau pas buat bisa ada adalah cara seperti ketika apa sebuah satu ' +
      'aku saya gue kita kami kamu anda mau ingin cari nyari namanya nama apaan gimana bagaimana tolong dong sih deh nih loh lho kok ' +
      'lagi sedang udah sudah belum terus lalu kemudian juga aja saja banget gitu begitu gini begini kayak semacam misal misalnya biasanya suka ' +
      'ituloh sesuatu benda hal nya kan ya yah oh eh nah sendiri sama terus sebelum setelah sesudah seberapa',
  ),
  en: words(
    'the a an and or of to in on at for from with by is are be when while that this it its as into like how what you your ' +
      'i we my me want need looking find thing things something stuff called name some one there then just kind sort over before after can do does',
  ),
}

/** Ejaan santai → baku. */
const slang: Record<string, string> = Object.fromEntries(
  `kalo:kalau klo:kalau yg:yang trus:terus trs:terus kaya:kayak kyk:kayak dgn:dengan utk:untuk tdk:tidak gak:tidak ga:tidak nggak:tidak
  lg:lagi udh:sudah dah:sudah ampe:sampai pencet:klik mencet:klik dipencet:klik dipencet:klik tekan:klik ditekan:klik diklik:klik ngeklik:klik
  nongol:muncul keluar:muncul timbul:muncul nampil:muncul tampil:muncul ilang:hilang menghilang:hilang
  muter:putar berputar:putar mutar:putar geser:geser digeser:geser ngegeser:geser swipe:geser
  burem:buram blur:buram ngeblur:buram bulet:bulat kotak2:kotak pop-up:popup notif:notifikasi hp:ponsel
  keliatan:terlihat nunjukin:menunjukkan diarahin:arahkan diarahkan:arahkan discroll:gulir scroll:gulir digulir:gulir scrol:gulir
  diketik:ketik ngetik:ketik kedip:berkedip kelap:berkedip gambarnya:gambar foto:gambar tulisan:teks text:teks`
    .split(/\s+/)
    .map((pair) => pair.split(':')),
)

/** Kata dalam satu kelompok saling mewakili. */
const groups: Record<Lang, string[][]> = {
  id: [
    ['klik', 'tombol', 'button'],
    ['muncul', 'popup', 'terbuka'],
    ['kotak', 'jendela', 'panel', 'kartu'],
    ['notifikasi', 'pemberitahuan', 'pesan', 'toast'],
    ['kecil', 'singkat'],
    ['pojok', 'sudut', 'tepi', 'melayang'],
    ['hilang', 'tertutup', 'memudar'],
    ['gambar', 'image'],
    ['geser', 'slide', 'swipe'],
    ['putar', 'spinner', 'melingkar'],
    ['loading', 'memuat', 'dimuat', 'tunggu'],
    ['ketik', 'typewriter', 'mengetik'],
    ['abu', 'skeleton', 'placeholder', 'kerangka'],
    ['buram', 'kaca', 'glass'],
    ['background', 'latar'],
    ['samping', 'horizontal'],
    ['ponsel', 'mobile'],
    ['angka', 'bilangan', 'number'],
    ['naik', 'bertambah', 'menghitung'],
    ['gulir', 'scroll'],
    ['bar', 'progress', 'indikator', 'garis'],
    ['keterangan', 'petunjuk', 'tooltip'],
    ['kursor', 'hover', 'arahkan', 'mouse'],
    ['pertanyaan', 'faq'],
    ['bergerak', 'animasi', 'berjalan'],
    ['pilihan', 'opsi', 'dropdown'],
    ['daftar', 'list', 'menu'],
    ['centang', 'checkbox'],
    ['saklar', 'switch', 'toggle'],
  ],
  en: [
    ['box', 'card', 'panel', 'window'],
    ['pops', 'popup', 'appears', 'opens'],
    ['hover', 'cursor', 'mouse', 'tooltip'],
    ['little', 'small', 'brief'],
    ['grey', 'gray', 'skeleton', 'placeholder'],
    ['blinking', 'pulse', 'shimmer'],
    ['loads', 'loading'],
    ['slide', 'swipe', 'carousel'],
    ['sideways', 'horizontal'],
    ['spinning', 'spinner', 'rotate'],
    ['notification', 'toast', 'message'],
    ['blurry', 'frosted', 'glass', 'blur'],
    ['typing', 'typewriter'],
  ],
}

const stemmers: [RegExp, number][] = [
  [/^(meng|meny|men|mem|me|ber|ter|di)/, 4],
  [/(nya|kan|lah)$/, 4],
  [/an$/, 5],
]

/** Bentuk dasar kasar. Cukup untuk pencarian karena Fuse juga mencocokkan potongan kata. */
function stem(word: string) {
  return stemmers.reduce((w, [affix, min]) => {
    const next = w.replace(affix, '')
    return next.length >= min ? next : w
  }, word)
}

export type Token = { text: string; weight: number }[]

/** Tiap token berisi beberapa bentuk; bobot yang lebih kecil berarti dugaan. */
export function tokenize(query: string, lang: Lang): Token[] {
  const raw = query
    .toLowerCase()
    .split(/[^\p{L}\p{N}+#-]+/u)
    .filter(Boolean)
  // Kata ulang ("muter-muter", "geser geser") cukup dihitung sekali.
  const normalized = raw
    .flatMap((w) => {
      const [first, second] = w.split('-')
      return first === second ? [first] : [w]
    })
    .map((w) => slang[w] ?? w)
  const meaningful = normalized.filter((w) => !stopwords[lang].has(w))
  const tokens = [...new Set(meaningful.length ? meaningful : normalized)]
  return tokens.map((word) => {
    const forms = new Map([[word, 1]])
    const add = (text: string, weight: number) => forms.has(text) || forms.set(text, weight)
    if (lang === 'id') add(stem(word), 0.9)
    else if (word.length > 3 && word.endsWith('s')) add(word.slice(0, -1), 0.9)
    for (const form of [...forms.keys()]) for (const group of groups[lang]) if (group.includes(form)) for (const other of group) add(other, 0.7)
    return [...forms].map(([text, weight]) => ({ text, weight }))
  })
}
