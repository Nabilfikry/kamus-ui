import { useRef, useState } from 'react'
import { Check } from 'lucide-react'

const rules = {
  nama: { label: 'Nama toko', check: (v: string) => (v.trim().length < 3 ? 'Tulis minimal 3 huruf.' : '') },
  kode: { label: 'Kode pos', check: (v: string) => (/^\d{5}$/.test(v) ? '' : 'Kode pos berisi 5 angka.') },
}
type Name = keyof typeof rules

export default function ValidatedForm() {
  const [values, setValues] = useState({ nama: '', kode: '' })
  const [checked, setChecked] = useState<Name[]>([])
  const [done, setDone] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const names = Object.keys(rules) as Name[]
  return (
    <form
      ref={form}
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        setChecked(names)
        const wrong = names.find((name) => rules[name].check(values[name]))
        if (wrong) form.current?.querySelector<HTMLInputElement>(`[name=${wrong}]`)?.focus()
        setDone(!wrong)
      }}
      className="w-full max-w-72 text-sm"
    >
      {names.map((name) => {
        const error = checked.includes(name) ? rules[name].check(values[name]) : ''
        const ok = checked.includes(name) && !error
        return (
          <label key={name} className="mb-2 block font-medium">
            {rules[name].label}
            <span className="relative mt-1.5 block">
              <input
                name={name}
                value={values[name]}
                aria-invalid={!!error}
                aria-describedby={`${name}-error`}
                onChange={(e) => { setValues({ ...values, [name]: e.target.value }); setDone(false) }}
                onBlur={() => values[name] && !checked.includes(name) && setChecked([...checked, name])}
                className={`h-11 w-full rounded-xl border bg-background px-3 text-base font-normal outline-none focus:ring-2 focus:ring-ring/40 ${error ? 'border-chart-4' : ok ? 'border-chart-2' : 'border-input'}`}
              />
              {ok && <Check className="absolute top-3.5 right-3 size-4 text-chart-2" />}
            </span>
            <span id={`${name}-error`} className="mt-1 block min-h-5 font-normal text-muted-foreground">{error}</span>
          </label>
        )
      })}
      <button className="h-10 rounded-full bg-primary px-5 font-medium text-primary-foreground">{done ? 'Tersimpan' : 'Simpan toko'}</button>
    </form>
  )
}
