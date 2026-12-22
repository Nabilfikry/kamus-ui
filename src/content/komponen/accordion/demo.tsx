import type { Controls } from '@/lib/controls'
import { ChevronDown } from 'lucide-react'
import { Accordion } from 'radix-ui'

const items = [
  { q: 'Berapa lama pengiriman?', a: 'Dua sampai empat hari kerja untuk Pulau Jawa.' },
  { q: 'Bisa bayar di tempat?', a: 'Bisa, untuk pesanan di bawah satu juta rupiah.' },
  { q: 'Bagaimana cara retur?', a: 'Ajukan lewat halaman pesanan maksimal tujuh hari.' },
]

export default function AccordionDemo({ duration = 200 }) {
  return (
    <Accordion.Root type="single" collapsible defaultValue="0" className="w-full max-w-xs self-start pt-4">
      <style>{`
        @keyframes accordion-open { from { height: 0 } to { height: var(--radix-accordion-content-height) } }
        @keyframes accordion-close { from { height: var(--radix-accordion-content-height) } to { height: 0 } }
      `}</style>
      {items.map((item, i) => (
        <Accordion.Item key={item.q} value={String(i)} className="border-b">
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between py-3 text-left text-sm font-medium">
              {item.q}
              <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content
            style={{ animationDuration: `${duration}ms` }}
            className="overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-[accordion-close_ease-out] data-[state=open]:animate-[accordion-open_ease-out]"
          >
            <p className="pb-3">{item.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0, max: 800, step: 50, default: 200, unit: ' ms' },
} satisfies Controls
