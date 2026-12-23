import type { Topic } from './topic'

/** Kejadian di dalam demo yang bisa bersuara. */
export const soundEvents = {
  klik: { id: 'Klik', en: 'Click' },
  buka: { id: 'Buka', en: 'Open' },
  tutup: { id: 'Tutup', en: 'Close' },
  nyala: { id: 'Aktif', en: 'On' },
  mati: { id: 'Nonaktif', en: 'Off' },
  pilih: { id: 'Pilih', en: 'Select' },
  hover: { id: 'Hover', en: 'Hover' },
  ambil: { id: 'Mulai menyeret', en: 'Start dragging' },
  lepas: { id: 'Lepas', en: 'Release' },
  nilai: { id: 'Nilai berubah', en: 'Value changed' },
  ketik: { id: 'Ketik', en: 'Type' },
  hapus: { id: 'Hapus huruf', en: 'Delete letter' },
  gulir: { id: 'Gulir', en: 'Scroll' },
} as const
export type SoundEvent = keyof typeof soundEvents
type SoundMap = Partial<Record<SoundEvent, string>>

/** Suara dasar yang berlaku di semua demo. */
const base: Record<SoundEvent, string> = {
  klik: 'klik-lembut', buka: 'buka', tutup: 'tutup', nyala: 'nyala', mati: 'mati', pilih: 'pindah', hover: 'sentuh',
  ambil: 'ambil', lepas: 'letakkan', nilai: 'tik', ketik: 'ketik', hapus: 'hapus', gulir: 'gulir',
}

const byCategory: Partial<Record<Topic['category'], SoundMap>> = {
  chart: { hover: 'data' },
  ai: { klik: 'gelembung' },
  'tiga-d': { klik: 'dengung', ambil: 'dengung', lepas: 'magnet' },
  transisi: { klik: 'desir' },
  loading: { klik: 'memuat' },
  latar: { klik: 'kilau' },
  teks: { klik: 'desir' },
  animasi: { klik: 'desir' },
}

/** Suara khusus untuk topik yang punya karakter sendiri. */
const byTopic: Record<string, SoundMap> = {
  checkbox: { nyala: 'centang', mati: 'hapus-centang' },
  'alert-dialog': { klik: 'peringatan' },
  alert: { klik: 'peringatan' },
  toast: { klik: 'notifikasi' },
  snackbar: { klik: 'kembali', nyala: 'centang' },
  'notification-center': { buka: 'notifikasi' },
  'emoji-picker': { klik: 'pop', nyala: 'pop' },
  'toggle-button': { nyala: 'pop', mati: 'hapus-centang' },
  rating: { nyala: 'kilau', pilih: 'kilau' },
  'number-input': { klik: 'naik' },
  'password-input': { nyala: 'buka-kunci', mati: 'kunci' },
  'swipe-cards': { klik: 'lempar', lepas: 'lempar' },
  'swipe-actions': { klik: 'buang', lepas: 'buang' },
  'pull-to-refresh': { ambil: 'karet', lepas: 'memuat', klik: 'memuat' },
  'long-press': { ambil: 'tahan' },
  'wheel-picker': { gulir: 'tik' },
  'chat-bubble': { klik: 'kirim' },
  'prompt-input': { klik: 'kirim' },
  'voice-orb': { nyala: 'rekam' },
  'human-approval': { klik: 'berhasil' },
  'ai-image-generation': { klik: 'kilau' },
  'gooey-nav': { klik: 'gelembung' },
  'bubble-menu': { buka: 'gelembung', klik: 'pop' },
  'radial-menu': { buka: 'pegas' },
  'fullscreen-menu': { buka: 'desir-panjang', tutup: 'kembali' },
  'dynamic-island': { nyala: 'pegas' },
  'floating-dock': { hover: 'sentuh', klik: 'pop' },
  carousel: { klik: 'desir' },
  lightbox: { klik: 'buka' },
  kanban: { klik: 'letakkan' },
  'sortable-list': { klik: 'magnet', lepas: 'magnet' },
  'code-block': { klik: 'centang' },
  'video-player': { klik: 'klik-mekanis' },
  ripple: { klik: 'tetes' },
  'magnetic-button': { hover: 'magnet' },
  spring: { klik: 'pegas' },
  'shared-element': { klik: 'desir' },
  neobrutalism: { klik: 'klik-mekanis' },
  neumorphism: { klik: 'ketuk-kayu' },
  'like-button': { nyala: 'pop', klik: 'pop', mati: 'hapus-centang' },
  'reaction-picker': { buka: 'gelembung', klik: 'pop' },
  confetti: { klik: 'meriah' },
  'success-check': { klik: 'berhasil' },
  'stateful-button': { klik: 'memuat' },
  'shake-error': { klik: 'gagal' },
  validation: { klik: 'enter' },
  'copy-feedback': { klik: 'centang' },
  'hold-to-confirm': { ambil: 'tahan', klik: 'tahan' },
  'slide-to-confirm': { lepas: 'buka-kunci' },
  'click-spark': { klik: 'kilau' },
  '3d-button': { klik: 'klik-mekanis' },
  'day-night-toggle': { nyala: 'nyala', mati: 'mati', klik: 'nyala' },
  'drag-stack': { lepas: 'kertas', klik: 'kertas' },
  'flip-card': { klik: 'kertas' },
  'image-lens': { hover: 'sentuh' },
  'glitch-text': { klik: 'gangguan' },
  typewriter: { klik: 'ketik' },
  'split-flap': { klik: 'gulir' },
  'number-ticker': { klik: 'naik' },
  'count-up': { klik: 'naik' },
  'neon-text': { klik: 'dengung' },
  'page-curl': { klik: 'kertas' },
  'liquid-transition': { klik: 'gelembung' },
  'pixel-transition': { klik: 'gangguan' },
  'optimistic-ui': { klik: 'kirim' },
  'undo-countdown': { klik: 'kembali' },
  'upload-progress': { klik: 'naik' },
  'dice-roll': { klik: 'jatuh' },
  'ball-pit': { klik: 'jatuh' },
  dissolve: { klik: 'desir-panjang' },
  'water-surface': { klik: 'tetes' },
  'ripple-background': { klik: 'tetes' },
  lightning: { klik: 'gangguan' },
  'squash-stretch': { klik: 'karet' },
  anticipation: { klik: 'pegas' },
  'pixel-art': { klik: 'koin' },
  'retro-os': { klik: 'klik-mekanis', buka: 'buka' },
  skeuomorphism: { klik: 'klik-mekanis' },
  claymorphism: { klik: 'karet' },
  'web-brutalism': { klik: 'klik-mekanis' },
  'terminal-style': { ketik: 'klik-mekanis' },
  scrapbook: { klik: 'kertas' },
  'goal-gradient': { klik: 'koin' },
  zeigarnik: { nyala: 'centang' },
  'fitts-law': { klik: 'tik' },
  affordance: { klik: 'klik-mekanis' },
  knob: { nilai: 'tik' },
  'cta-section': { klik: 'berhasil' },
  'newsletter-signup': { klik: 'kirim' },
  'contact-section': { klik: 'kirim' },
}

export const soundsOf = (topic: Topic): Record<SoundEvent, string> => ({ ...base, ...byCategory[topic.category], ...byTopic[topic.slug] })

const byTag: Partial<Record<string, SoundEvent[]>> = {
  klik: ['klik'], hover: ['hover'], geser: ['ambil', 'lepas'], ketik: ['ketik', 'hapus'], scroll: ['gulir'], menu: ['buka', 'tutup'],
}

/** Suara yang relevan untuk ditampilkan di halaman sebuah topik. */
export function suggestedSounds(topic: Topic) {
  const map = soundsOf(topic)
  const events = new Set<SoundEvent>([...(Object.keys(byTopic[topic.slug] ?? {}) as SoundEvent[]), ...topic.tags.flatMap((tag) => byTag[tag] ?? [])])
  if (!events.size) events.add('klik')
  const seen = new Set<string>()
  return [...events].map((event) => ({ event, id: map[event] })).filter(({ id }) => !seen.has(id) && seen.add(id))
}
