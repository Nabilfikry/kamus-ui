import type { Controls } from '@/lib/controls'
const text: Record<string, [string, string]> = { toko: ['Keranjang rotan bundar, tinggi 30 cm, dengan dua pegangan', 'Pembeli perlu bentuk dan ukurannya'], berita: ['Keranjang buatan Bu Sari yang memenangi lomba desa', 'Pembaca perlu ceritanya'], tautan: ['Lihat semua keranjang', 'Pengguna perlu tahu tujuannya'], hiasan: ['', 'Dilewati oleh pembaca layar'] }

export default function TextAlternatives({ context = 'toko', broken = false }) {
  const [alt, why] = text[context]
  return (
    <figure className="w-full max-w-xs"><div className="grid h-48 place-items-center overflow-hidden rounded-2xl bg-[#fde68a] text-[#451a03]">{broken ? <p className="p-5 text-center">{alt || 'Kosong'}</p> : <svg role="img" aria-label={alt} viewBox="0 0 160 120" className="h-44"><path d="M46 52Q50 12 80 12T114 52" fill="none" stroke="#92400e" strokeWidth="6" /><path d="M30 52H130L116 108H44Z" fill="#b45309" /><path d="M34 66H127M38 80H123M41 94H120M56 52L62 108M80 52V108M104 52L98 108" stroke="#fcd34d" strokeWidth="4" /></svg>}</div><figcaption className="mt-3"><code className="text-sm">alt="{alt}"</code><span className="mt-1 block text-muted-foreground">{why}</span></figcaption></figure>
  )
}

export const controls = {
  context: { type: 'select', label: 'Dipakai di', options: ['toko', 'berita', 'tautan', 'hiasan'], default: 'toko' },
  broken: { type: 'toggle', label: 'Gambar gagal dimuat', default: false },
} satisfies Controls
