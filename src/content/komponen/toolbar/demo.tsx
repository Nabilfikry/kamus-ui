import { useState } from 'react'
import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Underline } from 'lucide-react'
import { Toolbar } from 'radix-ui'

const button = 'grid size-9 place-items-center rounded-lg hover:bg-muted data-[state=on]:bg-accent data-[state=on]:text-link [&_svg]:size-4'

export default function TextToolbar() {
  const [marks, setMarks] = useState(['bold'])
  const [align, setAlign] = useState('left')
  return (
    <div className="w-full max-w-sm">
      <Toolbar.Root aria-label="Format teks" className="flex items-center gap-1 rounded-xl border bg-card p-1">
        <Toolbar.ToggleGroup type="multiple" value={marks} onValueChange={setMarks} aria-label="Gaya" className="flex gap-1">
          <Toolbar.ToggleItem value="bold" aria-label="Tebal" className={button}><Bold /></Toolbar.ToggleItem>
          <Toolbar.ToggleItem value="italic" aria-label="Miring" className={button}><Italic /></Toolbar.ToggleItem>
          <Toolbar.ToggleItem value="underline" aria-label="Garis bawah" className={button}><Underline /></Toolbar.ToggleItem>
        </Toolbar.ToggleGroup>
        <Toolbar.Separator className="mx-1 h-5 w-px bg-border" />
        <Toolbar.ToggleGroup type="single" value={align} onValueChange={(value) => value && setAlign(value)} aria-label="Perataan" className="flex gap-1">
          <Toolbar.ToggleItem value="left" aria-label="Rata kiri" className={button}><AlignLeft /></Toolbar.ToggleItem>
          <Toolbar.ToggleItem value="center" aria-label="Rata tengah" className={button}><AlignCenter /></Toolbar.ToggleItem>
          <Toolbar.ToggleItem value="right" aria-label="Rata kanan" className={button}><AlignRight /></Toolbar.ToggleItem>
        </Toolbar.ToggleGroup>
      </Toolbar.Root>
      <p
        style={{
          fontWeight: marks.includes('bold') ? 700 : 400,
          fontStyle: marks.includes('italic') ? 'italic' : 'normal',
          textDecoration: marks.includes('underline') ? 'underline' : 'none',
          textAlign: align as 'left',
        }}
        className="mt-4 px-1"
      >
        Pagi yang tenang di kebun teh.
      </p>
    </div>
  )
}
