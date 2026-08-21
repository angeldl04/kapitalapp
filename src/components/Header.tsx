import { ChevronLeft, Home, Grid3X3, Search, Tag, Phone } from 'lucide-react'
import { storeConfig } from '../data/config'
import type { Page, NavigateFn } from '../types'

interface HeaderProps {
  page: Page
  onBack: () => void
  navigate: NavigateFn
}

const pageTitles: Partial<Record<Page, string>> = {
  catalog: 'CATÁLOGO',
  product: 'FICHA DE PRODUCTO',
  brands: 'MARCAS',
  'size-finder': 'BUSCAR POR MEDIDA',
  contact: 'CONTACTO',
}

const navItems = [
  { page: 'home' as Page, label: 'INICIO', Icon: Home },
  { page: 'catalog' as Page, label: 'CATÁLOGO', Icon: Grid3X3 },
  { page: 'size-finder' as Page, label: 'BUSCAR', Icon: Search },
  { page: 'brands' as Page, label: 'MARCAS', Icon: Tag },
  { page: 'contact' as Page, label: 'CONTACTO', Icon: Phone },
]

export default function Header({ page, onBack, navigate }: HeaderProps) {
  if (page === 'home') {
    return (
      <header className="hidden md:flex flex-none h-14 bg-zinc-950/90 backdrop-blur border-b border-border items-center px-6 justify-between z-50">
        <span className="font-display text-xl font-bold tracking-widest text-white">{storeConfig.name}</span>
        <nav className="flex items-center gap-1">
          {navItems.map(({ page: p, label }) => (
            <button
              key={p}
              onClick={() => navigate(p)}
              className="px-3 py-1.5 text-xs font-display font-semibold tracking-widest text-zinc-400 hover:text-white transition-colors"
            >
              {label}
            </button>
          ))}
        </nav>
      </header>
    )
  }

  const activePage = page === 'product' ? 'catalog' : page

  return (
    <header className="flex-none h-14 bg-surface border-b border-border flex items-center px-4 justify-between z-50">
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors -ml-1 p-1"
      >
        <ChevronLeft size={20} strokeWidth={1.5} />
        <span className="text-xs font-display font-semibold tracking-widest hidden sm:block">VOLVER</span>
      </button>
      <span className="font-display text-base font-bold tracking-widest text-white">
        {pageTitles[page] || storeConfig.name}
      </span>
      {/* Desktop nav */}
      <nav className="hidden md:flex items-center gap-1">
        {navItems.map(({ page: p, label }) => (
          <button
            key={p}
            onClick={() => navigate(p)}
            className={`px-3 py-1.5 text-xs font-display font-semibold tracking-widest transition-colors ${
              activePage === p ? 'text-accent' : 'text-zinc-400 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </nav>
      {/* Mobile: empty right side for balance */}
      <div className="w-16 md:hidden" />
    </header>
  )
}
