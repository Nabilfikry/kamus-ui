import type { Controls } from '@/lib/controls'
import { HoverCard } from 'radix-ui'

export default function ProfileCard({ openDelay = 200, closeDelay = 150 }) {
  return (
    <p className="text-sm">
      Ditulis oleh{' '}
      <HoverCard.Root openDelay={openDelay} closeDelay={closeDelay}>
        <HoverCard.Trigger href="#ayu" onClick={(e) => e.preventDefault()} className="font-medium text-link underline underline-offset-4">
          Ayu Lestari
        </HoverCard.Trigger>
        <HoverCard.Portal>
          <HoverCard.Content sideOffset={8} className="z-50 w-64 rounded-2xl border bg-popover p-4 text-sm shadow-xl">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-[#9d174d] font-medium text-white">AL</span>
              <div>
                <p className="font-medium">Ayu Lestari</p>
                <p className="text-muted-foreground">Desainer produk</p>
              </div>
            </div>
            <p className="mt-3 leading-6 text-muted-foreground">Menulis tentang tipografi dan aksesibilitas dari Yogyakarta.</p>
          </HoverCard.Content>
        </HoverCard.Portal>
      </HoverCard.Root>{' '}
      minggu lalu.
    </p>
  )
}

export const controls = {
  openDelay: { type: 'range', label: 'Jeda buka', min: 0, max: 1000, step: 50, default: 200, unit: ' ms' },
  closeDelay: { type: 'range', label: 'Jeda tutup', min: 0, max: 600, step: 50, default: 150, unit: ' ms' },
} satisfies Controls
