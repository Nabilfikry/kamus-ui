import { ContextMenu } from 'radix-ui'

const items = [['Buka', 'Enter'], ['Ganti nama', 'F2'], ['Duplikat', 'Ctrl D']]
const row = 'flex cursor-default items-center justify-between gap-8 rounded-lg px-3 py-1.5 outline-none data-highlighted:bg-accent'

export default function FileMenu() {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger className="grid h-40 w-full max-w-xs place-items-center rounded-2xl border-2 border-dashed text-sm text-muted-foreground select-none">
        Klik kanan di sini
      </ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Content className="z-50 min-w-48 rounded-xl border bg-popover p-1 text-sm shadow-lg">
          {items.map(([label, key]) => (
            <ContextMenu.Item key={label} className={row}>
              {label} <kbd className="font-mono text-xs text-muted-foreground">{key}</kbd>
            </ContextMenu.Item>
          ))}
          <ContextMenu.Separator className="my-1 h-px bg-border" />
          <ContextMenu.Item className={`${row} text-chart-4`}>Hapus</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  )
}
