import { ArrowRight, MessageCircle, Phone, ChevronDown } from 'lucide-react'
import { storeConfig } from '../data/config'
import { products } from '../data/products'
import { brands } from '../data/brands'
import ProductCard from '../components/ProductCard'
import type { NavigateFn } from '../types'

interface HomeProps {
  navigate: NavigateFn
}

export default function Home({ navigate }: HomeProps) {

  const whatsappUrl = `https://wa.me/${storeConfig.whatsappNumber}?text=Hola%2C%20quisiera%20información%20sobre%20sus%20llantas.`

  return (
    <div className="min-h-full">
      {/* Mobile Header (home-only) */}
      <div className="md:hidden absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3">
        <img src={storeConfig.compactLogo} alt={storeConfig.name} className="h-12 w-auto object-contain drop-shadow-lg" />
      </div>

      {/* HERO */}
      <section className="relative min-h-[100svh] md:min-h-[90vh] flex flex-col justify-end overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={storeConfig.heroImage}
            alt="Llantas premium"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-950/20" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 px-5 pb-12 md:px-16 md:pb-20 max-w-2xl">
          <p className="text-accent text-xs font-display font-bold tracking-[0.3em] mb-3 uppercase">
            {storeConfig.tagline}
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-black text-white leading-[0.95] tracking-wide mb-4 uppercase">
            {storeConfig.coverTitle}
          </h1>
          <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-8">
            {storeConfig.coverSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate('catalog')}
              className="flex items-center justify-center gap-2 bg-accent hover:bg-accent-light text-white font-display font-bold text-sm tracking-widest px-6 py-3.5 rounded transition-colors"
            >
              VER CATÁLOGO <ArrowRight size={16} />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-white/30 hover:border-white/60 text-white font-display font-bold text-sm tracking-widest px-6 py-3.5 rounded transition-colors"
            >
              CONTACTAR <MessageCircle size={16} />
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <ChevronDown size={20} className="text-white/40" />
        </div>
      </section>

      {/* PROMO BANNER */}
      <div className="bg-accent px-5 py-3 text-center">
        <p className="font-display text-sm font-bold tracking-widest text-white">{storeConfig.promoText}</p>
      </div>

      {/* BRANDS */}
      <section className="px-5 py-10 md:px-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-black text-white tracking-widest uppercase">Marcas</h2>
          <button
            onClick={() => navigate('brands')}
            className="text-xs font-display font-bold text-accent tracking-widest flex items-center gap-1 hover:gap-2 transition-all"
          >
            VER TODAS <ArrowRight size={12} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {brands.map((brand) => (
            <button
              key={brand.id}
              onClick={() => navigate('catalog', { brand: brand.id })}
              className="flex-none flex flex-col items-center gap-2 bg-surface border border-border hover:border-border2 rounded-lg px-5 py-4 transition-all hover:bg-surface2 group min-w-[90px]"
            >
              <div className="w-10 h-10 rounded-full bg-surface2 flex items-center justify-center group-hover:bg-surface3 transition-colors">
                <span className="font-display text-xs font-black text-zinc-300 tracking-tight">
                  {brand.nombre.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <span className="font-display text-xs font-bold text-zinc-400 tracking-widest whitespace-nowrap">
                {brand.nombre.toUpperCase()}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="px-5 pb-10 md:px-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-black text-white tracking-widest uppercase">Destacados</h2>
          <button
            onClick={() => navigate('catalog')}
            className="text-xs font-display font-bold text-accent tracking-widest flex items-center gap-1 hover:gap-2 transition-all"
          >
            VER TODO <ArrowRight size={12} />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

        </div>
      </section>

      {/* SIZE FINDER CTA */}
      <section className="mx-5 mb-10 md:mx-16 bg-surface border border-border rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-black text-white tracking-wide uppercase mb-1">
            ¿No sabes qué medida necesitas?
          </h3>
          <p className="text-zinc-500 text-sm">Usa nuestra herramienta de búsqueda por medida</p>
        </div>
        <button
          onClick={() => navigate('size-finder')}
          className="flex-none flex items-center gap-2 bg-accent hover:bg-accent-light text-white font-display font-bold text-sm tracking-widest px-5 py-3 rounded transition-colors"
        >
          BUSCAR MEDIDA <ArrowRight size={14} />
        </button>
      </section>

      {/* FOOTER */}
      <footer className="bg-surface border-t border-border px-5 py-8 md:px-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <img src={storeConfig.footerLogo} alt={storeConfig.name} className="h-24 w-auto max-w-full rounded-md object-contain mb-2" loading="lazy" />
            <p className="text-zinc-500 text-sm">{storeConfig.tagline}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/${storeConfig.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-xs tracking-widest px-4 py-2.5 rounded transition-colors"
            >
              <MessageCircle size={14} /> WHATSAPP
            </a>
            <a
              href={`tel:${storeConfig.phone}`}
              className="flex items-center gap-2 border border-border2 hover:border-zinc-500 text-zinc-300 font-display font-bold text-xs tracking-widest px-4 py-2.5 rounded transition-colors"
            >
              <Phone size={14} /> LLAMAR
            </a>
          </div>
        </div>
        <div className="mt-6 pt-4 border-t border-border flex flex-col sm:flex-row gap-2 sm:gap-6 text-zinc-600 text-xs">
          <span>{storeConfig.address}</span>
          <span>{storeConfig.schedule.weekdays}</span>
          <span>{storeConfig.schedule.saturday}</span>
        </div>
      </footer>
    </div>
  )
}
