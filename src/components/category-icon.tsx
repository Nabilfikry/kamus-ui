import {
  Accessibility, AppWindow, BarChart3, Blocks, Box, Compass, Component, Layers, LayoutGrid, Library, Loader, Menu, MousePointerClick, Palette,
  PanelsTopLeft, Ruler, Scale, ScrollText, Smartphone, Sparkles, SquarePen, Type, Wallpaper, Zap, type LucideIcon,
} from 'lucide-react'
import type { CategoryId } from '@/lib/topic'

const icons: Record<CategoryId, LucideIcon> = {
  komponen: Component, form: SquarePen, navbar: Menu, navigasi: Compass, mobile: Smartphone, ai: Sparkles,
  animasi: Zap, transisi: Layers, teks: Type, scroll: ScrollText, mikrointeraksi: MousePointerClick, loading: Loader,
  'tiga-d': Box, latar: Wallpaper, 'gaya-visual': Palette, genre: AppWindow, layout: LayoutGrid, bagian: PanelsTopLeft,
  chart: BarChart3, 'prinsip-desain': Ruler, 'hukum-ux': Scale, aksesibilitas: Accessibility, library: Library,
}

export function CategoryIcon({ id, className }: { id: CategoryId; className?: string }) {
  const Icon = icons[id] ?? Blocks
  return <Icon aria-hidden className={className} />
}
