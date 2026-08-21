import { ArrowRight } from 'lucide-react'
import { brands } from '../data/brands'
import { products } from '../data/products'
import type { NavigateFn } from '../types'

interface BrandsProps {
  navigate: NavigateFn
}

const brandColors: Record<string, string> = {
  michelin: 'from-blue-950',
  bridgestone: 'from-red-950',
  continental: 'from-zinc-800',
  pirelli: 'from-yellow-950',
  goodyear: 'from-sky-950',
}

export default function Brands({ navigate }: BrandsProps) {
  return (
    <div className="min-h-full px-4 py-6">
      <p className="text-zinc-500 text-xs mb-6">
        Selecciona una marca para ver todos sus modelos disponibles.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {brands.map((brand) => {
          const count = products.filter((p) => p.marca.toLowerCase() === brand.id).length
          const gradientFrom = brandColors[brand.id] || 'from-zinc-900'

          return (
            <button
              key={brand.id}
              onClick={() => navigate('catalog', { brand: brand.id })}
              className={`group bg-gradient-to-br ${gradientFrom} to-zinc-950 border border-border hover:border-border2 rounded-xl p-5 text-left transition-all duration-300 hover:translate-y-[-2px] hover:shadow-xl hover:shadow-black/50`}
            >
              {/* Logo area */}
              <div className="w-14 h-14 rounded-full bg-zinc-900/80 flex items-center justify-center mb-4 border border-border group-hover:border-border2 transition-colors">
                <span className="font-display text-xl font-black text-white tracking-tight">
                  {brand.nombre.slice(0, 2).toUpperCase()}
                </span>
              </div>

              <h3 className="font-display text-2xl font-black text-white tracking-widest uppercase mb-1">
                {brand.nombre}
              </h3>
              <p className="text-zinc-600 text-xs mb-3">{brand.pais}</p>
              <p className="text-zinc-400 text-xs leading-relaxed mb-4">{brand.descripcion}</p>

              <div className="flex items-center justify-between">
                <span className="text-zinc-500 text-xs">
                  <span className="text-zinc-200 font-semibold">{count}</span> modelos
                </span>
                <span className="flex items-center gap-1 text-accent text-xs font-display font-bold tracking-widest group-hover:gap-2 transition-all">
                  VER TODOS <ArrowRight size={12} />
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
