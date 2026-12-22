import { ChevronDown } from 'lucide-react'
import { DropdownMenu } from 'radix-ui'

export default function SplitButton() {
  return (
    <div role="group" aria-label="Terbitkan" className="flex text-sm font-medium text-white">
      <button className="h-10 rounded-l-full bg-[#0f766e] pr-4 pl-5 hover:bg-[#115e59]">Terbitkan</button>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger aria-label="Pilihan terbit lain" className="h-10 rounded-r-full border-l border-white/25 bg-[#0f766e] pr-3.5 pl-2.5 hover:bg-[#115e59]">
          <ChevronDown className="size-4" />
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content align="end" sideOffset={6} className="z-50 min-w-44 rounded-xl border bg-popover p-1 text-sm shadow-lg">
            {['Jadwalkan', 'Simpan sebagai draf', 'Terbitkan diam-diam'].map((item) => (
              <DropdownMenu.Item key={item} className="cursor-pointer rounded-lg px-3 py-2 outline-none data-highlighted:bg-accent">
                {item}
              </DropdownMenu.Item>
            ))}
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  )
}
