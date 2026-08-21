import { ArrowRight } from 'lucide-react'
import TirePlaceholder from './TirePlaceholder'
import type { Product, NavigateFn } from '../types'

interface ProductCardProps {
  product: Product
  navigate: NavigateFn
}

export default function ProductCard({ product, navigate }: ProductCardProps) {
  return (
    <div
      onClick={() => navigate('product', { product })}
      className="bg-surface border border-border rounded-lg overflow-hidden cursor-pointer group hover:border-border2 transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg hover:shadow-black/50"
    >
      {/* Imagen */}
      <div className="relative">
        {product.imagen ? (
          <img
            src={product.imagen}
            alt={`${product.marca} ${product.modelo}`}
            className="w-full h-48 object-contain"
          />
        ) : (
          <TirePlaceholder
            brand={product.marca}
            model={product.modelo}
            size="md"
          />
        )}

        {/* Posición sobre la imagen */}
        <div className="absolute top-2 right-2">
          <span className="px-2 py-1 rounded bg-zinc-950/90 border border-border text-[9px] font-bold tracking-widest text-zinc-300 uppercase">
            {product.posicion}
          </span>
        </div>
      </div>

      {/* Información */}
      <div className="p-3">

        {/* Marca */}
        <p className="text-zinc-500 text-[10px] font-semibold tracking-widest uppercase mb-0.5">
          {product.marca}
        </p>

        {/* Modelo */}
        <h3 className="font-display text-lg font-bold text-white leading-tight tracking-wide mb-1">
          {product.modelo}
        </h3>

        {/* Medida */}
        <p className="text-zinc-400 text-xs font-mono mb-2">
          {product.medida}
        </p>

        {/* Posición */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[9px] text-zinc-600 uppercase tracking-widest">
            Posición
          </span>

          <span className="text-[10px] font-semibold text-zinc-300 uppercase">
            {product.posicion}
          </span>
        </div>

        {/* Tipo de vehículo */}
        <div className="flex flex-wrap gap-1 mb-2">
          {product.tipoVehiculo.map((tipo) => (
            <span
              key={tipo}
              className="px-2 py-1 rounded bg-zinc-900 border border-border text-[9px] text-zinc-400 uppercase"
            >
              {tipo.replace('-', ' ')}
            </span>
          ))}
        </div>

        {/* Uso */}
        <p className="text-zinc-500 text-[10px] capitalize mb-3">
          {product.uso.join(' · ')}
        </p>

        {/* Precio y botón */}
        <div className="flex items-end justify-between">
          <div>
            {product.precio ? (
              <p className="font-display text-xl font-bold text-white">
                ${product.precio.toLocaleString('es-CO')}
              </p>
            ) : (
              <p className="font-display text-sm text-zinc-500">
                Consultar precio
              </p>
            )}
          </div>

          <button
            className="flex items-center gap-1 text-accent text-xs font-display font-bold tracking-widest group-hover:gap-2 transition-all"
          >
            VER <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  )
}