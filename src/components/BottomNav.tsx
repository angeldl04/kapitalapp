import { Home, Grid3X3, Search, Tag, Phone } from 'lucide-react'
import type { Page, NavigateFn } from '../types'

interface BottomNavProps {
  page: Page
  navigate: NavigateFn
}

const items = [
  { page: 'home' as Page, label: 'INICIO', Icon: Home },
  { page: 'catalog' as Page, label: 'CATÁLOGO', Icon: Grid3X3 },
  { page: 'size-finder' as Page, label: 'BUSCAR', Icon: Search },
  { page: 'brands' as Page, label: 'MARCAS', Icon: Tag },
  { page: 'contact' as Page, label: 'CONTACTO', Icon: Phone },
]

export default function BottomNav({ page, navigate }: BottomNavProps) {
  const activePage = page === 'product' ? 'catalog' : page

  return (
    <nav className="md:hidden flex-none h-16 bg-surface border-t border-border flex">
      {items.map(({ page: p, label, Icon }) => {
        const active = activePage === p
        return (
          <button
            key={p}
            onClick={() => navigate(p)}
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors ${
              active ? 'text-accent' : 'text-dim hover:text-zinc-300'
            }`}
          >
            <Icon size={20} strokeWidth={active ? 2.5 : 1.5} />
            <span className="text-[9px] font-display font-semibold tracking-widest">{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
