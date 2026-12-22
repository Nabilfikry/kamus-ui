import type { Controls } from '@/lib/controls'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { NavigationMenu } from 'radix-ui'

const stop = (e: { preventDefault(): void }) => e.preventDefault()
/** Isi halaman contoh supaya ada yang digulir. */
const Page = () => (
  <div className="mx-auto max-w-2xl space-y-3 p-5" aria-hidden>
    <div className="h-36 rounded-2xl bg-chart-5/80" />
    <div className="grid grid-cols-3 gap-3">
      <div className="h-24 rounded-xl bg-chart-3/80" /><div className="h-24 rounded-xl bg-chart-4/80" /><div className="h-24 rounded-xl bg-chart-2/80" />
    </div>
    {[70, 90, 60, 80].map((w) => <div key={w} className="h-3 rounded bg-muted" style={{ width: `${w}%` }} />)}
    <div className="h-52 rounded-2xl bg-chart-1/80" />
    <div className="grid grid-cols-2 gap-3"><div className="h-40 rounded-xl bg-chart-6/80" /><div className="h-40 rounded-xl bg-chart-4/80" /></div>
    <div className="h-52 rounded-2xl bg-chart-3/80" />
  </div>
)

const menus = {
  Belanja: [['Dapur', 'Mug, piring, teko', 'bg-chart-3'], ['Ruang tamu', 'Lampu, bantal, vas', 'bg-chart-2'], ['Kamar', 'Seprai, selimut', 'bg-chart-5'], ['Taman', 'Pot dan alat', 'bg-chart-6']],
  Cerita: [['Perajin', 'Orang di balik barang', 'bg-chart-4'], ['Bahan', 'Dari mana asalnya', 'bg-chart-1']],
}

export default function MegaMenu({ delay = 120 }) {
  const [open, setOpen] = useState('Belanja')
  return (
    <div className="relative h-full overflow-hidden">
      <NavigationMenu.Root value={open} onValueChange={setOpen} delayDuration={delay} aria-label="Utama" className="relative z-10 border-b bg-background text-sm font-medium">
        <NavigationMenu.List className="flex h-14 items-center gap-1 px-4">
          <li className="mr-3 text-base font-semibold">Griya</li>
          {Object.entries(menus).map(([name, links]) => (
            <NavigationMenu.Item key={name} value={name}>
              <NavigationMenu.Trigger className="group flex items-center gap-1 rounded-lg px-3 py-2 hover:bg-muted">{name}<ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" /></NavigationMenu.Trigger>
              <NavigationMenu.Content className="grid grid-cols-2 gap-1 p-3">
                {links.map(([title, text, color]) => (
                  <NavigationMenu.Link key={title} href={`#${title}`} onClick={stop} className="flex gap-3 rounded-xl p-3 hover:bg-muted">
                    <span className={`mt-0.5 size-8 shrink-0 rounded-lg ${color}`} />
                    <span>{title}<span className="block font-normal text-muted-foreground">{text}</span></span>
                  </NavigationMenu.Link>
                ))}
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          ))}
        </NavigationMenu.List>
        <NavigationMenu.Viewport className="absolute inset-x-0 top-full border-b bg-popover shadow-xl" />
      </NavigationMenu.Root>
      <Page />
    </div>
  )
}

export const controls = {
  delay: { type: 'range', label: 'Jeda buka', min: 0, max: 600, step: 20, default: 120, unit: ' ms' },
} satisfies Controls
