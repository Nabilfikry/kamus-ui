import { useState } from 'react'
import { Globe } from 'lucide-react'

const languages = [['id', 'Bahasa Indonesia', 'Selamat datang'], ['en', 'English', 'Welcome'], ['ja', '日本語', 'ようこそ'], ['ar', 'العربية', 'أهلا وسهلا']] as const

export default function LanguageSwitcher() {
  const [active, setActive] = useState(0)
  const [code, , hello] = languages[active]
  return (
    <div className="w-full max-w-72 text-sm">
      <p lang={code} dir={code === 'ar' ? 'rtl' : 'ltr'} className="mb-6 h-12 text-4xl font-semibold tracking-tight text-chart-2">{hello}</p>
      <fieldset className="divide-y rounded-2xl border bg-card">
        <legend className="sr-only">Bahasa</legend>
        {languages.map(([id, name], i) => <label key={id} className="flex cursor-pointer items-center gap-3 px-4 py-3 has-checked:font-medium has-focus-visible:outline-2 has-focus-visible:outline-ring"><Globe className={`size-4 ${i === active ? 'text-chart-2' : 'text-muted-foreground'}`} /><span lang={id} className="flex-1">{name}</span><input type="radio" name="bahasa" checked={i === active} onChange={() => setActive(i)} className="accent-chart-2" /></label>)}
      </fieldset>
    </div>
  )
}
