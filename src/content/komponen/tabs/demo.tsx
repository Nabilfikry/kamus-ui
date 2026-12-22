import type { Controls } from '@/lib/controls'
import { useId, useState } from 'react'
import { motion } from 'motion/react'
import { Tabs } from 'radix-ui'

const tabs = [
  { id: 'ringkasan', label: 'Ringkasan', body: 'Penjualan naik 12% dibanding bulan lalu.' },
  { id: 'pesanan', label: 'Pesanan', body: 'Ada 8 pesanan yang menunggu dikirim.' },
  { id: 'stok', label: 'Stok', body: 'Biji kopi Gayo tersisa 3 kilogram.' },
]

export default function TabsDemo({ duration = 0.35, bounce = 0.15 }) {
  const [active, setActive] = useState('ringkasan')
  const id = useId()
  return (
    <Tabs.Root value={active} onValueChange={setActive} className="w-full max-w-xs">
      <Tabs.List className="flex rounded-full bg-muted p-1">
        {tabs.map((tab) => (
          <Tabs.Trigger
            key={tab.id}
            value={tab.id}
            className="relative h-8 flex-1 rounded-full text-sm font-medium text-muted-foreground data-[state=active]:text-primary-foreground"
          >
            {active === tab.id && (
              <motion.span
                layoutId={id}
                transition={{ type: 'spring', duration, bounce }}
                className="absolute inset-0 rounded-full bg-primary"
              />
            )}
            <span className="relative">{tab.label}</span>
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {tabs.map((tab) => (
        <Tabs.Content key={tab.id} value={tab.id} className="mt-3 rounded-xl border bg-card p-4 text-sm">
          {tab.body}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  )
}

export const controls = {
  duration: { type: 'range', label: 'Durasi', min: 0.1, max: 1.5, step: 0.05, default: 0.35, unit: ' s' },
  bounce: { type: 'range', label: 'Pantulan', min: 0, max: 0.8, step: 0.05, default: 0.15 },
} satisfies Controls
