import type { Controls } from '@/lib/controls'
import { Copy, EllipsisVertical, Pencil, Share2, Trash2 } from 'lucide-react'
import { DropdownMenu } from 'radix-ui'

const row = 'flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 outline-none data-highlighted:bg-accent [&_svg]:size-4'

export default function ActionMenu({ align = 'end', offset = 6 }) {
  return (
    <div className="flex w-full max-w-xs items-center justify-between rounded-xl border bg-card p-4 text-sm">
      <span className="font-medium">Laporan Januari.pdf</span>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger aria-label="Tindakan untuk Laporan Januari.pdf" className="rounded-lg p-1.5 hover:bg-muted">
          <EllipsisVertical className="size-4" />
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content align={align as 'start' | 'center' | 'end'} sideOffset={offset} className="z-50 min-w-44 rounded-xl border bg-popover p-1 text-sm shadow-lg">
            <DropdownMenu.Item className={row}><Pencil className="text-chart-1" /> Ganti nama</DropdownMenu.Item>
            <DropdownMenu.Item className={row}><Copy className="text-chart-5" /> Duplikat</DropdownMenu.Item>
            <DropdownMenu.Item className={row}><Share2 className="text-chart-2" /> Bagikan</DropdownMenu.Item>
            <DropdownMenu.Separator className="my-1 h-px bg-border" />
            <DropdownMenu.Item className={row}><Trash2 className="text-chart-4" /> Hapus</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  )
}

export const controls = {
  align: { type: 'select', label: 'Perataan', options: ['start', 'center', 'end'], default: 'end' },
  offset: { type: 'range', label: 'Jarak', min: 0, max: 24, step: 2, default: 6, unit: ' px' },
} satisfies Controls
