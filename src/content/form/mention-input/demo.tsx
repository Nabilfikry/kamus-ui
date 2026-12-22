import { useRef, useState } from 'react'

const people = [['ayu', 'bg-chart-4'], ['bima', 'bg-chart-2'], ['citra', 'bg-chart-5'], ['dimas', 'bg-chart-3']]

export default function MentionInput() {
  const [text, setText] = useState('Tolong cek ya @')
  const [active, setActive] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const word = /@(\w*)$/.exec(text)
  const matches = word ? people.filter(([name]) => name.startsWith(word[1].toLowerCase()) && name !== word[1]) : []
  const pick = (name: string) => { setText(text.replace(/@\w*$/, `@${name} `)); setActive(0); input.current?.focus() }
  return (
    <div className="relative mb-32 w-full max-w-72 text-sm">
      <label htmlFor="komentar" className="font-medium">Komentar</label>
      <input
        ref={input}
        id="komentar"
        role="combobox"
        aria-expanded={matches.length > 0}
        aria-controls="orang"
        autoComplete="off"
        value={text}
        onChange={(e) => { setText(e.target.value); setActive(0) }}
        onKeyDown={(e) => {
          if (!matches.length) return
          if (e.key === 'ArrowDown') setActive((active + 1) % matches.length)
          else if (e.key === 'ArrowUp') setActive((active - 1 + matches.length) % matches.length)
          else if (e.key === 'Enter' || e.key === 'Tab') pick(matches[active][0])
          else return
          e.preventDefault()
        }}
        className="mt-1.5 h-11 w-full rounded-xl border border-input bg-background px-3 text-base outline-none focus:border-ring sm:text-sm"
      />
      {matches.length > 0 && (
        <ul id="orang" role="listbox" aria-label="Orang" className="absolute inset-x-0 top-full mt-1.5 rounded-xl border bg-popover p-1 shadow-xl">
          {matches.map(([name, color], i) => (
            <li key={name} role="option" aria-selected={i === active} onPointerDown={(e) => { e.preventDefault(); pick(name) }} className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 ${i === active ? 'bg-accent' : ''}`}>
              <span className={`size-5 rounded-full ${color}`} />{name}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
