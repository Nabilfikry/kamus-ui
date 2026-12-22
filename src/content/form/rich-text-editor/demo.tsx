import { useState } from 'react'
import { Bold, Italic, List } from 'lucide-react'

const tools = [
  { command: 'bold', label: 'Tebal', Icon: Bold },
  { command: 'italic', label: 'Miring', Icon: Italic },
  { command: 'insertUnorderedList', label: 'Daftar', Icon: List },
]

export default function RichTextEditor() {
  const [active, setActive] = useState<string[]>([])
  const sync = () => setActive(tools.filter((tool) => document.queryCommandState(tool.command)).map((tool) => tool.command))
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl border bg-card text-sm">
      <div role="toolbar" aria-label="Format" className="flex gap-1 border-b p-1.5">
        {tools.map(({ command, label, Icon }) => (
          <button key={command} aria-label={label} aria-pressed={active.includes(command)} onMouseDown={(e) => e.preventDefault()} onClick={() => { document.execCommand(command); sync() }} className={`grid size-8 place-items-center rounded-lg ${active.includes(command) ? 'bg-chart-4/25' : 'hover:bg-muted'}`}>
            <Icon className="size-4" />
          </button>
        ))}
      </div>
      <div
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline
        aria-label="Isi catatan"
        onKeyUp={sync}
        onMouseUp={sync}
        className="min-h-36 p-4 leading-6 outline-none [&_ul]:list-disc [&_ul]:pl-5"
      >
        <p>Pilih kata ini, lalu tekan <b>Tebal</b>.</p>
      </div>
    </div>
  )
}
