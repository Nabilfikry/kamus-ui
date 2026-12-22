import { useState } from 'react'
import { Bell } from 'lucide-react'
import { Popover } from 'radix-ui'

const initial = [
  { text: 'Citra mengomentari Beranda', time: '5 menit lalu', color: 'bg-chart-4', unread: true },
  { text: 'Pembayaran Januari diterima', time: '1 jam lalu', color: 'bg-chart-2', unread: true },
  { text: 'Laporan mingguan siap', time: 'Kemarin', color: 'bg-chart-3', unread: false },
]

export default function NotificationCenter() {
  const [items, setItems] = useState(initial)
  const count = items.filter((item) => item.unread).length
  return (
    <Popover.Root>
      <Popover.Trigger aria-label={`Notifikasi, ${count} belum dibaca`} className="relative grid size-12 place-items-center rounded-full border bg-card hover:bg-muted">
        <Bell className="size-5" />
        {count > 0 && <span className="absolute -top-0.5 -right-0.5 grid size-5 place-items-center rounded-full bg-[#be185d] text-xs font-medium text-white">{count}</span>}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content sideOffset={8} className="z-50 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border bg-popover text-sm shadow-xl outline-none">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <h3 className="font-medium">Notifikasi</h3>
            <button disabled={!count} onClick={() => setItems(items.map((item) => ({ ...item, unread: false })))} className="text-link disabled:text-muted-foreground">Tandai semua dibaca</button>
          </div>
          {items.map((item) => (
            <div key={item.text} className="flex items-center gap-3 px-4 py-3">
              <span className={`size-2 shrink-0 rounded-full ${item.unread ? item.color : 'bg-transparent'}`} />
              <div>
                <p className={item.unread ? 'font-medium' : 'text-muted-foreground'}>{item.text}</p>
                <p className="text-xs text-muted-foreground">{item.time}</p>
              </div>
            </div>
          ))}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}
