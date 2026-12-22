import type { Controls } from '@/lib/controls'

export default function ContainerQueries({ width = 340 }) {
  return (
    <div className="@container max-w-full rounded-2xl border border-dashed border-input p-2" style={{ width }}>
      <div className="flex flex-col gap-3 rounded-xl bg-card p-3 @2xs:flex-row @2xs:items-center">
        <div className="grid h-20 shrink-0 place-items-center rounded-lg bg-[#0f766e] font-semibold text-white @2xs:w-20">
          Gayo
        </div>
        <div className="text-sm">
          <p className="font-medium">Kopi Gayo 250 g</p>
          <p className="text-muted-foreground">
            <span className="@2xs:hidden">Wadah sempit: ditumpuk</span>
            <span className="hidden @2xs:inline">Wadah lebar: menyamping</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export const controls = {
  width: { type: 'range', label: 'Lebar wadah', min: 180, max: 480, step: 10, default: 340, unit: ' px' },
} satisfies Controls
