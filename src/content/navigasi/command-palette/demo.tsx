import { useState } from 'react'
import { Command } from 'cmdk'

const commands = ['Buat dokumen', 'Undang anggota', 'Ganti tema', 'Buka pengaturan']

export default function CommandPalette() {
  const [last, setLast] = useState('')
  return (
    <Command label="Perintah" className="w-full max-w-xs overflow-hidden rounded-2xl border bg-popover text-sm shadow-xl">
      <Command.Input placeholder="Ketik perintah…" className="h-11 w-full border-b bg-transparent px-4 text-base outline-none placeholder:text-muted-foreground" />
      <Command.List className="h-40 overflow-y-auto p-1.5">
        <Command.Empty className="p-4 text-center text-muted-foreground">Tidak ada perintah yang cocok.</Command.Empty>
        {commands.map((name) => (
          <Command.Item key={name} onSelect={() => setLast(name)} className="cursor-pointer rounded-lg px-3 py-2 data-[selected=true]:bg-accent">
            {name}
          </Command.Item>
        ))}
      </Command.List>
      <p aria-live="polite" className="border-t px-4 py-2 text-xs text-muted-foreground">
        {last ? `Dijalankan: ${last}` : 'Pilih dengan panah, lalu Enter'}
      </p>
    </Command>
  )
}
