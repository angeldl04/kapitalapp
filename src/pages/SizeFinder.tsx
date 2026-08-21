import { useState } from 'react'
import { Search, ArrowRight } from 'lucide-react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import type { NavigateFn } from '../types'

interface SizeFinderProps {
  navigate: NavigateFn
}

const anchoOptions = [155, 165, 175, 185, 195, 205, 215, 225, 235, 245, 255, 265, 275, 285, 295, 305]
const perfilOptions = [30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80]
const rinOptions = [13, 14, 15, 16, 17, 18, 19, 20, 21, 22]

export default function SizeFinder({ navigate }: SizeFinderProps) {
  const [ancho, setAncho] = useState('')
  const [perfil, setPerfil] = useState('')
  const [rin, setRin] = useState('')
  const [searched, setSearched] = useState(false)

  const results = searched
    ? products.filter(
        (p) =>
          (!ancho || p.ancho === Number(ancho)) &&
          (!perfil || p.perfil === Number(perfil)) &&
          (!rin || p.rin === Number(rin))
      )
    : []

  const handleSearch = () => {
    if (!ancho && !perfil && !rin) return
    setSearched(true)
  }

  const medida = [ancho, perfil ? `/${perfil}` : '', rin ? ` R${rin}` : ''].join('')

  return (
    <div className="min-h-full px-4 py-6">
      {/* Explanation */}
      <div className="mb-6 p-4 bg-surface border border-border rounded-xl">
        <p className="text-zinc-400 text-sm leading-relaxed mb-3">
          Ingresa las medidas de tu llanta para encontrar los modelos compatibles.
          Puedes ver la medida en el flanco de tu llanta actual, en el formato:
        </p>
        <div className="flex items-center justify-center gap-0 font-mono text-2xl font-bold">
          <span className="text-accent">205</span>
          <span className="text-zinc-500">/</span>
          <span className="text-white">55</span>
          <span className="text-zinc-600 text-lg ml-1">R</span>
          <span className="text-zinc-300">16</span>
        </div>
        <div className="flex justify-center gap-0 mt-1">
          <span className="text-[10px] text-accent text-center w-10 mr-4">Ancho</span>
          <span className="text-[10px] text-zinc-400 text-center w-8 mx-2">Perfil</span>
          <span className="text-[10px] text-zinc-500 text-center w-8 ml-4">Rin</span>
        </div>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div>
          <label className="text-[10px] font-display font-bold tracking-widest text-zinc-500 uppercase block mb-2">
            Ancho (mm)
          </label>
          <select
            value={ancho}
            onChange={(e) => setAncho(e.target.value)}
            className="w-full bg-surface border border-border rounded-lg px-3 py-3 text-sm text-zinc-100 focus:outline-none focus:border-accent transition-colors appearance-none text-center"
          >
            <option value="">—</option>
            {anchoOptions.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-[10px] font-display font-bold tracking-widest text-zinc-500 uppercase block mb-2">
            Perfil (%)
          </label>
          <select
            value={perfil}
            onChange={(e) => setPerfil(e.target.value)}
            className="w-full bg-surface border border-border rounded-lg px-3 py-3 text-sm text-zinc-100 focus:outline-none focus:border-accent transition-colors appearance-none text-center"
          >
            <option value="">—</option>
            {perfilOptions.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-[10px] font-display font-bold tracking-widest text-zinc-500 uppercase block mb-2">
            Rin (")
          </label>
          <select
            value={rin}
            onChange={(e) => setRin(e.target.value)}
            className="w-full bg-surface border border-border rounded-lg px-3 py-3 text-sm text-zinc-100 focus:outline-none focus:border-accent transition-colors appearance-none text-center"
          >
            <option value="">—</option>
            {rinOptions.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Preview */}
      {(ancho || perfil || rin) && (
        <div className="flex items-center justify-center mb-4 py-3 bg-surface2 rounded-lg border border-border">
          <span className="font-mono text-zinc-500 text-lg">Medida: </span>
          <span className="font-mono text-xl font-bold text-white ml-2">
            {ancho || '???'}
            <span className="text-zinc-600">/</span>
            {perfil || '??'}
            <span className="text-zinc-400 text-base"> R</span>
            {rin || '??'}
          </span>
        </div>
      )}

      {/* Search button */}
      <button
        onClick={handleSearch}
        disabled={!ancho && !perfil && !rin}
        className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent-light disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-display font-bold text-sm tracking-widest py-4 rounded-lg transition-colors mb-8"
      >
        <Search size={18} />
        BUSCAR LLANTAS
      </button>

      {/* Results */}
      {searched && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-xl font-black text-white tracking-widest">
              RESULTADOS
            </h3>
            <span className="text-zinc-500 text-xs">
              <span className="text-zinc-200 font-semibold">{results.length}</span> llantas compatibles
            </span>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} navigate={navigate} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center py-12 text-center">
              <div className="w-14 h-14 rounded-full bg-surface flex items-center justify-center mb-4">
                <Search size={22} className="text-dim" />
              </div>
              <h4 className="font-display text-lg font-bold text-zinc-400 tracking-widest mb-2">
                SIN RESULTADOS
              </h4>
              <p className="text-zinc-600 text-sm mb-4">
                No encontramos llantas para la medida <span className="font-mono text-zinc-400">{medida}</span>.<br/>
                Contáctanos y te buscamos la llanta que necesitas.
              </p>
              <button
                onClick={() => navigate('contact')}
                className="flex items-center gap-2 text-sm font-display font-bold text-accent tracking-widest"
              >
                CONTACTAR ASESOR <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
