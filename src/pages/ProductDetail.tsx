import { useState } from 'react'
import { MessageCircle, Phone, ChevronLeft } from 'lucide-react'
import TirePlaceholder from '../components/TirePlaceholder'
import { storeConfig } from '../data/config'
import { getProductVariants, positionLabel } from '../data/productGroups'
import type { Product, NavigateFn } from '../types'

interface ProductDetailProps {
  product: Product
  navigate: NavigateFn
  onBack: () => void
}

export default function ProductDetail({
  product: initialProduct,
  navigate,
  onBack,
}: ProductDetailProps) {
  const [tab, setTab] = useState<'specs' | 'desc'>('specs')
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedProductId, setSelectedProductId] = useState(initialProduct.id)
  const variants = getProductVariants(initialProduct)
  const product = variants.find((variant) => variant.id === selectedProductId) ?? initialProduct

  const selectMeasure = (variant: Product) => {
    setSelectedProductId(variant.id)
    setSelectedImage(0)
  }

  const position = positionLabel(product.posicion)
  const hasUpcoming = variants.some((variant) => variant.proximamente)
  const inquiry = product.proximamente
    ? (product.posicion === 'por-confirmar' ? 'Quisiera confirmar la posición y la fecha de disponibilidad.' : 'Quisiera consultar la fecha de disponibilidad.')
    : product.posicion === 'por-confirmar'
      ? 'Quisiera confirmar la posición, el precio y la disponibilidad.'
      : 'Quisiera conocer precio y disponibilidad.'

  const whatsappMsg = encodeURIComponent(
    `Hola, estoy interesado en la ${product.categoria === 'camara' ? 'cámara de aire' : 'llanta'} ${product.marca} ${product.modelo} ${product.medida} (${position}). ${inquiry}`
  )

  const whatsappUrl = `https://wa.me/${storeConfig.whatsappNumber}?text=${whatsappMsg}`

  const specs = [
    {
      label: 'Marca',
      value: product.marca,
    },
    {
      label: 'Modelo',
      value: product.modelo,
    },
    {
      label: 'Medida',
      value: product.medida,
    },
    {
      label: 'Posición',
      value: position,
    },
    ...(product.especificacion ? [{ label: 'Especificación', value: product.especificacion }] : []),
    ...(product.proximamente ? [{ label: 'Disponibilidad', value: 'Próximamente según catálogo' }] : []),
    ...(product.categoria === 'camara'
      ? [{ label: 'Categoría', value: 'Cámara de aire para motocicleta' }]
      : [
        { label: 'Tipo de vehículo', value: product.tipoVehiculo.join(', ') },
        { label: 'Uso', value: product.uso.join(', ') },
      ]),
  ]

  return (
    <div className="min-h-full pb-8">

      {/* Back nav */}
      <div className="flex items-center gap-2 px-4 py-3 sticky top-0 z-30 bg-zinc-950/95 backdrop-blur border-b border-border">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-zinc-400 hover:text-white text-xs transition-colors"
        >
          <ChevronLeft size={16} strokeWidth={2} />

          <span className="font-display font-bold tracking-widest">
            CATÁLOGO
          </span>
        </button>

        <span className="text-zinc-700 mx-1">/</span>

        <span className="text-xs text-zinc-500 font-display font-semibold tracking-widest">
          {product.marca.toUpperCase()}
        </span>

        <span className="text-zinc-700 mx-1">/</span>

        <span className="text-xs text-accent font-display font-semibold tracking-widest truncate">
          {product.modelo.toUpperCase()}
        </span>
      </div>

      {/* Image gallery */}
      <div className="relative">

        {/* Imagen principal */}
        <div className="relative h-72 md:h-96 bg-surface flex items-center justify-center overflow-hidden">
          {product.imagenes.length > 0 && product.imagenes[selectedImage] ? (
            <img
              src={product.imagenes[selectedImage]}
              alt={`${product.marca} ${product.modelo} ${position}`}
              className="w-full h-full object-contain"
            />
          ) : product.imagen ? (
            <img
              src={product.imagen}
              alt={`${product.marca} ${product.modelo} ${position}`}
              className="w-full h-full object-contain"
            />
          ) : (
            <TirePlaceholder
              brand={product.marca}
              model={product.modelo}
              size="xl"
              className="!h-72 md:!h-96"
            />
          )}
        </div>

        {!product.imagen && product.marca === 'Eurogrip' && (
          <p className="text-center text-zinc-500 text-xs pt-2">Fotografía del modelo pendiente</p>
        )}

        {/* Miniaturas */}
        <div className="flex gap-2 px-4 py-3 overflow-x-auto">
          {product.imagenes.map((imagen, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelectedImage(i)}
              className={`w-16 h-16 border rounded overflow-hidden flex-none transition-all ${
                selectedImage === i
                  ? 'border-accent'
                  : 'border-border hover:border-zinc-500'
              }`}
            >
              {imagen ? (
                <img
                  src={imagen}
                  alt={`${product.modelo} ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <TirePlaceholder
                  size="sm"
                  className="!h-16"
                />
              )}
            </button>
          ))}
        </div>

      </div>

      {/* Product info */}
      <div className="px-4 pb-6">

        {/* Brand */}
        <p className="text-zinc-500 text-xs font-semibold tracking-widest uppercase mb-1">
          {product.marca}
        </p>

        {/* Model */}
        <h1 className="font-display text-4xl font-black text-white tracking-wide uppercase leading-none mb-2">
          {product.modelo}
        </h1>

        {/* Measure + Position */}
        <div className="flex flex-wrap items-center gap-2 mb-4">

          <p className="font-mono text-zinc-400 text-lg">
            {product.medida}
          </p>

          <span className="text-zinc-700">
            •
          </span>

          <span
            className={`text-xs font-display font-bold tracking-widest uppercase px-2.5 py-1 rounded border ${
              product.posicion === 'delantera'
                ? 'text-blue-400 border-blue-400/30 bg-blue-400/10'
                : product.posicion === 'trasera'
                  ? 'text-orange-400 border-orange-400/30 bg-orange-400/10'
                  : 'text-zinc-300 border-border bg-surface2'
            }`}
          >
            {position}
          </span>

        </div>

        {product.proximamente && (
          <p className="text-amber-400 text-sm font-semibold mb-3">Próximamente según el catálogo. Consulta la fecha de llegada.</p>
        )}
        {product.nota && (
          <p className="text-amber-400 text-xs leading-relaxed mb-4" role="note">{product.nota}</p>
        )}

        {/* Medidas disponibles: se mantienen las referencias originales */}
        <section className="mb-5" aria-label="Medidas disponibles">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h2 className="font-display text-sm font-bold tracking-widest text-zinc-300 uppercase">
              {hasUpcoming ? 'Medidas del catálogo' : 'Medidas disponibles'}
            </h2>
            <span className="text-zinc-500 text-xs">
              {variants.length} {variants.length === 1 ? 'medida' : 'medidas'}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                aria-pressed={product.id === variant.id}
                onClick={() => selectMeasure(variant)}
                className={`px-3 py-2 rounded-lg border font-mono text-sm transition-colors ${
                  product.id === variant.id
                    ? 'border-accent bg-accent/10 text-white'
                    : 'border-border text-zinc-400 hover:border-border2 hover:text-white'
                }`}
              >
                {variant.medida}
                {variant.proximamente && <span className="block text-[10px] text-amber-400">Próximamente</span>}
              </button>
            ))}
          </div>
          {variants.length > 1 && (
            <p className="text-zinc-500 text-xs mt-2">
              Selecciona una medida para ver su imagen y especificaciones.
            </p>
          )}
        </section>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-3 mb-8">

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-sm tracking-widest py-4 rounded-lg transition-colors"
          >
            <MessageCircle size={18} />
            {product.proximamente || product.posicion === 'por-confirmar'
              ? 'CONSULTAR POR WHATSAPP'
              : 'COMPRAR / CONTACTAR POR WHATSAPP'}
          </a>

          <div className="grid grid-cols-2 gap-3">

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-accent/40 hover:border-accent text-accent font-display font-bold text-xs tracking-widest py-3.5 rounded-lg transition-colors"
            >
              <MessageCircle size={15} />
              COTIZACIÓN
            </a>

            <a
              href={`tel:${storeConfig.phone}`}
              className="flex items-center justify-center gap-2 border border-border hover:border-border2 text-zinc-300 font-display font-bold text-xs tracking-widest py-3.5 rounded-lg transition-colors"
            >
              <Phone size={15} />
              LLAMAR
            </a>

          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border mb-4">

          <button
            onClick={() => setTab('specs')}
            className={`flex-1 pb-3 font-display font-bold text-sm tracking-widest transition-colors border-b-2 ${
              tab === 'specs'
                ? 'text-white border-accent'
                : 'text-zinc-500 border-transparent hover:text-zinc-300'
            }`}
          >
            ESPECIFICACIONES
          </button>

          <button
            onClick={() => setTab('desc')}
            className={`flex-1 pb-3 font-display font-bold text-sm tracking-widest transition-colors border-b-2 ${
              tab === 'desc'
                ? 'text-white border-accent'
                : 'text-zinc-500 border-transparent hover:text-zinc-300'
            }`}
          >
            DESCRIPCIÓN
          </button>

        </div>

        {/* Specifications */}
        {tab === 'specs' && (
          <div className="space-y-0">

            {specs.map((spec, i) => (
              <div
                key={spec.label}
                className={`flex items-center justify-between gap-4 py-3 ${
                  i < specs.length - 1
                    ? 'border-b border-border'
                    : ''
                }`}
              >

                <span className="text-zinc-500 text-xs font-semibold tracking-widest uppercase">
                  {spec.label}
                </span>

                <span className={`text-zinc-200 text-sm font-mono text-right ${spec.label === 'Especificación' ? '' : 'capitalize'}`}>
                  {spec.value}
                </span>

              </div>
            ))}

          </div>
        )}

        {/* Description */}
        {tab === 'desc' && (
          <div className="py-2">

            <p className="text-zinc-300 text-sm leading-relaxed">
              {product.descripcion}
            </p>

            {/* Position */}
            <div className="mt-5">
              <p className="text-zinc-600 text-[10px] font-display font-bold tracking-widest uppercase mb-2">
                POSICIÓN
              </p>

              <span className="inline-flex text-xs bg-surface2 text-zinc-300 px-3 py-1.5 rounded border border-border capitalize">
                {position}
              </span>
            </div>

            {/* Vehicle types */}
            {product.tipoVehiculo.length > 0 && <div className="mt-4">
              <p className="text-zinc-600 text-[10px] font-display font-bold tracking-widest uppercase mb-2">
                TIPO DE VEHÍCULO
              </p>

              <div className="flex flex-wrap gap-2">
                {product.tipoVehiculo.map((tipo) => (
                  <span
                    key={tipo}
                    className="text-xs bg-surface2 text-zinc-400 px-3 py-1.5 rounded border border-border capitalize"
                  >
                    {tipo.replace('-', ' ')}
                  </span>
                ))}
              </div>
            </div>}

            {/* Uses */}
            {product.uso.length > 0 && <div className="mt-4">
              <p className="text-zinc-600 text-[10px] font-display font-bold tracking-widest uppercase mb-2">
                USO
              </p>

              <div className="flex flex-wrap gap-2">
                {product.uso.map((u) => (
                  <span
                    key={u}
                    className="text-xs bg-surface2 text-zinc-400 px-3 py-1.5 rounded border border-border capitalize"
                  >
                    {u.replace('-', ' ')}
                  </span>
                ))}
              </div>
            </div>}

          </div>
        )}

      </div>

      <footer className="flex justify-center border-t border-border bg-surface px-4 py-6">
        <img
          src={storeConfig.footerLogo}
          alt={storeConfig.name}
          className="h-24 w-auto max-w-full rounded-md object-contain"
          loading="lazy"
        />
      </footer>
    </div>
  )
}