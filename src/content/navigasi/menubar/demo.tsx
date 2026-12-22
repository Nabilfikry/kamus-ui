import { Menubar } from 'radix-ui'

const menus = { File: [['Baru', 'Ctrl N'], ['Buka', 'Ctrl O'], ['Simpan', 'Ctrl S']], Edit: [['Urungkan', 'Ctrl Z'], ['Potong', 'Ctrl X'], ['Tempel', 'Ctrl V']], Lihat: [['Perbesar', 'Ctrl +'], ['Layar penuh', 'F11']] }

export default function AppMenubar() {
  return (
    <Menubar.Root className="flex rounded-xl border bg-card p-1 text-sm">
      {Object.entries(menus).map(([name, items]) => (
        <Menubar.Menu key={name}>
          <Menubar.Trigger className="rounded-lg px-3.5 py-1.5 font-medium outline-none data-highlighted:bg-muted data-[state=open]:bg-chart-2/25">{name}</Menubar.Trigger>
          <Menubar.Portal>
            <Menubar.Content align="start" sideOffset={6} className="z-50 min-w-48 rounded-xl border bg-popover p-1 text-sm shadow-xl">
              {items.map(([label, key]) => <Menubar.Item key={label} className="flex cursor-default justify-between rounded-lg px-3 py-1.5 outline-none data-highlighted:bg-chart-2/25">{label}<span className="font-mono text-xs text-muted-foreground">{key}</span></Menubar.Item>)}
            </Menubar.Content>
          </Menubar.Portal>
        </Menubar.Menu>
      ))}
    </Menubar.Root>
  )
}
