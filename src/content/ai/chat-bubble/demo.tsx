import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { motion } from 'motion/react'

const start = [{ me: false, text: 'Halo, ada yang bisa dibantu?' }, { me: true, text: 'Pesanan saya belum sampai.' }, { me: true, text: 'Nomornya KS-2048.' }, { me: false, text: 'Kurirnya sudah dekat, sekitar 10 menit lagi.' }]

export default function ChatBubbles({ radius = 20, bounce = 0.3 }) {
  const [messages, setMessages] = useState(start)
  return (
    <div className="w-full max-w-80 text-sm">
      <ol role="log" aria-label="Percakapan" className="flex h-64 flex-col justify-end overflow-hidden">
        {messages.slice(-6).map(({ me, text }, i, all) => {
          const last = all[i + 1]?.me !== me
          return (
            <motion.li key={messages.length - all.length + i} initial={i === all.length - 1 && messages !== start ? { opacity: 0, scale: 0.7, y: 16 } : false} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: 'spring', duration: 0.4, bounce }} style={{ borderRadius: radius, [me ? 'borderBottomRightRadius' : 'borderBottomLeftRadius']: last ? 4 : radius }} className={`max-w-[80%] px-4 py-2.5 ${last ? 'mb-3' : 'mb-1'} ${me ? 'origin-bottom-right self-end bg-[#115e59] text-white' : 'origin-bottom-left self-start bg-muted'}`}>
              <span className="sr-only">{me ? 'Anda: ' : 'Toko: '}</span>{text}
            </motion.li>
          )
        })}
      </ol>
      <button onClick={() => setMessages([...messages, { me: messages.length % 2 === 0, text: messages.length % 2 ? 'Sama-sama!' : 'Baik, terima kasih.' }])} className="mt-2 h-10 w-full rounded-full border border-input font-medium hover:bg-muted">Kirim pesan contoh</button>
    </div>
  )
}

export const controls = {
  radius: { type: 'range', label: 'Radius', min: 4, max: 28, step: 2, default: 20, unit: ' px' },
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.6, step: 0.05, default: 0.3 },
} satisfies Controls
