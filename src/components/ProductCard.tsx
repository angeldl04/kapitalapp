import { ArrowRight } from 'lucide-react'
import TirePlaceholder from './TirePlaceholder'
import { getGroupMinPrice, getProductVariants } from '../data/productGroups'
import type { Product, NavigateFn } from '../types'

interface ProductCardProps {
  product: Product
  matchingVariants?: Product[]
  navigate: NavigateFn
}

export default function ProductCard({ product, matchingVariants, navigate }: ProductCardProps) {
  const variants = matchingVariants ?? [product]
  const allVariants = matchingVariants ? getProductVariants(product) : variants
  const sizes = [...new Set(variants.map((variant) => variant.medida))]
  const totalMeasures = new Set(allVariants.map((variant) => variant.medida)).size
  const price = getGroupMinPrice(variants)
  const vehicleTypes = [...new Set(variants.flatMap((variant) => variant.tipoVehiculo))]
  const uses = [...new Set(variants.flatMap((variant) => variant.uso))]
  const displayImage = product.imagen || variants.find((variant) => variant.imagen)?.imagen

  return (
    <div
      onClick={() => navigate('product', { product })}
      className="bg-surface border border-border rounded-lg overflow-hidden cursor-pointer group hover:border-border2 transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg hover:shadow-black/50"
    >
      {/* Imagen */}
      <div className="relative">
        {displayImage ? (
          <img
            src={displayImage}
            alt={`${product.marca} ${product.modelo} ${product.posicion}`}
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

        {/* Medidas disponibles para esta posición */}
        <div className="mb-3" data-measure-count={totalMeasures}>
          <p className="text-zinc-300 text-xs font-semibold mb-1.5">
            {sizes.length < totalMeasures
              ? `${sizes.length} de ${totalMeasures} medidas`
              : `${totalMeasures} ${totalMeasures === 1 ? 'medida disponible' : 'medidas disponibles'}`}
          </p>
          <div className="flex flex-wrap gap-1">
            {sizes.slice(0, 3).map((size) => (
              <span key={size} className="px-1.5 py-1 bg-zinc-900 border border-border rounded text-[10px] font-mono text-zinc-400">
                {size}
              </span>
            ))}
            {sizes.length > 3 && (
              <span className="px-1.5 py-1 text-[10px] font-semibold text-accent">
                +{sizes.length - 3} más
              </span>
            )}
          </div>
        </div>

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
          {vehicleTypes.map((tipo) => (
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
          {uses.join(' · ')}
        </p>

        {/* Precio y botón */}
        <div className="flex items-end justify-between">
          <div>
            {price !== null ? (
              <div>
                {variants.length > 1 && <p className="text-zinc-500 text-[10px] font-semibold uppercase">Desde</p>}
                <p className="font-display text-xl font-bold text-white">
                  ${price.toLocaleString('es-CO')}
                </p>
              </div>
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