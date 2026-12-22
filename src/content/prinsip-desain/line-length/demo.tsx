import type { Controls } from '@/lib/controls'
export default function LineLength({ measure = 46, leading = 1.6, size = 16 }) {
  return <p style={{ maxWidth: `${measure}ch`, lineHeight: leading, fontSize: size }} className="border-l-4 border-chart-3 pl-4">Pembuat peta zaman dulu menggambar monster di laut yang belum pernah mereka datangi. Bukan untuk menakuti, melainkan untuk jujur: di sini kami tidak tahu. Peta hari ini hampir tidak punya ruang kosong, dan mungkin karena itu kita jarang mengaku tersesat.</p>
}

export const controls = {
  measure: { type: 'range', label: 'Panjang baris', min: 18, max: 100, step: 1, default: 46, unit: ' huruf' },
  leading: { type: 'range', label: 'Jarak baris', min: 0.9, max: 2.4, step: 0.05, default: 1.6 },
  size: { type: 'range', label: 'Ukuran huruf', min: 11, max: 24, step: 1, default: 16, unit: ' px' },
} satisfies Controls
