import { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { products } from '../data/products'
import { compareProductGroups, getGroupMinPrice, getProductGroupKey, groupProducts } from '../data/productGroups'
import { brands } from '../data/brands'
import { storeConfig } from '../data/config'
import ProductCard from '../components/ProductCard'
import type { NavigateFn, Uso, TipoVehiculo } from '../types'

interface CatalogProps {
  navigate: NavigateFn
  initialBrand?: string
  initialQuery?: string
  initialSize?: string
}

type SortKey = 'precio-asc' | 'precio-desc' | 'marca' | 'nuevo'

/* =========================
   OPCIONES DE USO
========================= */

const usoOptions: { value: Uso; label: string }[] = [
  { value: 'ciudad', label: 'Ciudad' },
  { value: 'deportivo', label: 'Deportivo' },
  { value: 'carretera', label: 'Carretera' },
  { value: 'aventura', label: 'Aventura' },
  { value: 'off-road', label: 'Off-road' },
  { value: 'competencia', label: 'Competencia' },
  { value: 'viaje', label: 'Viaje' },
]

/* =========================
   TIPOS DE VEHÍCULO
========================= */

const vehiculoOptions: { value: TipoVehiculo; label: string }[] = [
  { value: 'scooter', label: 'Scooter' },
  { value: 'deportivo', label: 'Deportivo' },
  { value: 'naked', label: 'Naked' },
  { value: 'touring', label: 'Touring' },
  { value: 'enduro', label: 'Enduro' },
  { value: 'doble-proposito', label: 'Doble propósito' },
  { value: 'cruiser', label: 'Cruiser' },
  { value: 'off-road', label: 'Off-road' },
]

/* =========================
   MEDIDAS
========================= */

const anchoOptions = [
  70,
  80,
  90,
  100,
  110,
  120,
  130,
  140,
  150,
  160,
  170,
  180,
  190,
  200,
]

const perfilOptions = [
  50,
  55,
  60,
  65,
  70,
  75,
  80,
  85,
  90,
  100,
]

const rinOptions = [
  10,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  21,
]

/* =========================
   ORDENAMIENTO
========================= */

const sortOptions: { value: SortKey; label: string }[] = [
  {
    value: 'precio-asc',
    label: 'Precio: menor a mayor',
  },
  {
    value: 'precio-desc',
    label: 'Precio: mayor a menor',
  },
  {
    value: 'marca',
    label: 'Marca (A–Z)',
  },
  {
    value: 'nuevo',
    label: 'Más recientes',
  },
]

/* =========================
   CATÁLOGO
========================= */

export default function Catalog({
  navigate,
  initialBrand = '',
  initialQuery = '',
}: CatalogProps) {
  const [query, setQuery] = useState(initialQuery)

  const [selectedBrand, setSelectedBrand] =
    useState(initialBrand)

  const [selectedUso, setSelectedUso] =
    useState<Uso | ''>('')

  const [selectedVehiculo, setSelectedVehiculo] =
    useState<TipoVehiculo | ''>('')

  const [selectedAncho, setSelectedAncho] =
    useState('')

  const [selectedPerfil, setSelectedPerfil] =
    useState('')

  const [selectedRin, setSelectedRin] =
    useState('')

  const [sort, setSort] =
    useState<SortKey>('marca')

  const [showFilters, setShowFilters] =
    useState(false)

  const [showSort, setShowSort] =
    useState(false)

  const [sizeSearched, setSizeSearched] =
    useState(false)

  /* =========================
     FILTRADO
  ========================= */

  const filtered = useMemo(() => {
    let result = [...products]

    /* BUSCADOR */

    if (query) {
      const q = query.toLowerCase().trim()

      result = result.filter(
        (p) =>
          p.marca.toLowerCase().includes(q) ||
          p.modelo.toLowerCase().includes(q) ||
          p.medida.toLowerCase().includes(q)
      )
    }

    /* MARCA */

    if (selectedBrand) {
      result = result.filter(
        (p) =>
          p.marca.toLowerCase() ===
          selectedBrand.toLowerCase()
      )
    }

    /* USO */

    if (selectedUso) {
      result = result.filter((p) =>
        p.uso.includes(selectedUso)
      )
    }

    /* TIPO DE VEHÍCULO */

    if (selectedVehiculo) {
      result = result.filter((p) =>
        p.tipoVehiculo.includes(selectedVehiculo)
      )
    }

    /* =========================
       FILTRO POR MEDIDA
    ========================= */

    if (sizeSearched) {
      result = result.filter((p) => {
        const medida = p.medida
          .toLowerCase()
          .replace(/\s/g, '')

        /*
          Ejemplos:

          120-70-17
          180-55-17
          90-90-21
        */

        const partes = medida.split('-')

        if (partes.length < 3) {
          return false
        }

        const ancho = selectedAncho
          ? partes[0] === selectedAncho
          : true

        const perfil = selectedPerfil
          ? partes[1] === selectedPerfil
          : true

        const rin = selectedRin
          ? partes[2] === selectedRin
          : true

        return ancho && perfil && rin
      })
    }

    return result
  }, [
    query,
    selectedBrand,
    selectedUso,
    selectedVehiculo,
    selectedAncho,
    selectedPerfil,
    selectedRin,
    sizeSearched,
  ])

  // Agrupa después de filtrar: cada tarjeta representa un modelo y una posición,
  // pero conserva las variantes que coinciden con la búsqueda.
  const grouped = useMemo(() => {
    return groupProducts(filtered).sort((a, b) => {
      if (sort === 'precio-asc' || sort === 'precio-desc') {
        const priceA = getGroupMinPrice(a)
        const priceB = getGroupMinPrice(b)
        if (priceA === null && priceB !== null) return 1
        if (priceB === null && priceA !== null) return -1
        if (priceA !== null && priceB !== null && priceA !== priceB) {
          return sort === 'precio-asc' ? priceA - priceB : priceB - priceA
        }
      }
      if (sort === 'nuevo') {
        const latestA = Math.max(...a.map((product) => product.id))
        const latestB = Math.max(...b.map((product) => product.id))
        if (latestA !== latestB) return latestB - latestA
      }
      return compareProductGroups(a, b)
    })
  }, [filtered, sort])

  /* =========================
     LIMPIAR FILTROS
  ========================= */

  const clearAll = () => {
    setSelectedBrand('')
    setSelectedUso('')
    setSelectedVehiculo('')
    setSelectedAncho('')
    setSelectedPerfil('')
    setSelectedRin('')
    setSizeSearched(false)
    setQuery('')
  }

  const hasSizeInput =
    selectedAncho ||
    selectedPerfil ||
    selectedRin

  const activeFilterCount = [
    selectedUso,
    selectedVehiculo,
    sizeSearched && hasSizeInput,
  ].filter(Boolean).length

  /* =========================
     RENDER
  ========================= */

  return (
    <div className="min-h-full">

      {/* =========================
          HEADER
      ========================= */}

      <div className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur border-b border-border">

        {/* NOMBRE DE TIENDA */}

        <div className="flex items-center justify-between px-4 pt-4 pb-2">

          <h1>
            <img
              src={storeConfig.compactLogo}
              alt={storeConfig.name}
              className="h-12 w-auto max-w-[150px] object-contain"
            />
          </h1>

          <span className="text-zinc-600 text-[10px] font-display font-semibold tracking-widest uppercase">
            CATÁLOGO
          </span>

        </div>

        {/* =========================
            MARCAS
        ========================= */}

        <div className="flex gap-0 overflow-x-auto px-4 pb-0">

          <button
            onClick={() => setSelectedBrand('')}
            className={`flex-none px-4 py-2.5 text-xs font-display font-bold tracking-widest border-b-2 transition-colors whitespace-nowrap ${
              selectedBrand === ''
                ? 'text-white border-accent'
                : 'text-zinc-500 border-transparent hover:text-zinc-300'
            }`}
          >
            TODAS
          </button>

          {brands.map((b) => (
            <button
              key={b.id}
              onClick={() =>
                setSelectedBrand(
                  selectedBrand === b.id
                    ? ''
                    : b.id
                )
              }
              className={`flex-none px-4 py-2.5 text-xs font-display font-bold tracking-widest border-b-2 transition-colors whitespace-nowrap ${
                selectedBrand === b.id
                  ? 'text-white border-accent'
                  : 'text-zinc-500 border-transparent hover:text-zinc-300'
              }`}
            >
              {b.nombre.toUpperCase()}
            </button>
          ))}

        </div>

        {/* =========================
            BUSCADOR
        ========================= */}

        <div className="flex items-center gap-2 px-4 py-3">

          <div className="relative flex-1">

            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-dim pointer-events-none"
            />

            <input
              value={query}
              onChange={(e) =>
                setQuery(e.target.value)
              }
              placeholder="Buscar modelo, medida..."
              className="w-full bg-surface border border-border rounded-lg pl-9 pr-8 py-2.5 text-sm text-zinc-100 placeholder:text-dim focus:outline-none focus:border-accent transition-colors"
            />

            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-dim hover:text-zinc-300"
              >
                <X size={13} />
              </button>
            )}

          </div>

          {/* FILTROS */}

          <button
            onClick={() =>
              setShowFilters(!showFilters)
            }
            className={`flex-none flex items-center gap-1.5 text-xs font-display font-bold tracking-widest px-3 py-2.5 rounded-lg border transition-colors ${
              activeFilterCount > 0
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border text-zinc-400 hover:border-border2'
            }`}
          >
            <SlidersHorizontal size={14} />

            {activeFilterCount > 0 && (
              <span>
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* ORDENAR */}

          <div className="relative flex-none">

            <button
              onClick={() =>
                setShowSort(!showSort)
              }
              className="flex items-center gap-1 text-xs font-display font-semibold tracking-widest px-3 py-2.5 rounded-lg border border-border text-zinc-400 hover:border-border2"
            >
              <ChevronDown
                size={14}
                className={`transition-transform ${
                  showSort
                    ? 'rotate-180'
                    : ''
                }`}
              />
            </button>

            {showSort && (
              <div className="absolute right-0 top-full mt-1 bg-surface2 border border-border rounded-lg overflow-hidden z-50 min-w-[200px] shadow-xl">

                {sortOptions.map((opt) => (

                  <button
                    key={opt.value}
                    onClick={() => {
                      setSort(opt.value)
                      setShowSort(false)
                    }}
                    className={`w-full text-left px-4 py-3 text-xs font-semibold transition-colors ${
                      sort === opt.value
                        ? 'text-accent bg-accent/5'
                        : 'text-zinc-300 hover:bg-surface3'
                    }`}
                  >
                    {opt.label}
                  </button>

                ))}

              </div>
            )}

          </div>

        </div>

      </div>

      {/* =========================
          FILTROS AVANZADOS
      ========================= */}

      {showFilters && (

        <div className="mx-4 mt-3 p-4 bg-surface border border-border rounded-xl">

          <div className="flex items-center justify-between mb-4">

            <h3 className="font-display font-bold text-xs tracking-widest text-zinc-400">
              FILTROS
            </h3>

            <button
              onClick={clearAll}
              className="text-xs text-accent hover:text-accent-light font-semibold"
            >
              Limpiar todo
            </button>

          </div>

          <div className="space-y-4">

            {/* =========================
                USO
            ========================= */}

            <div>

              <p className="text-[10px] font-display font-bold tracking-widest text-zinc-600 mb-2">
                USO
              </p>

              <div className="flex flex-wrap gap-1.5">

                {usoOptions.map((opt) => (

                  <button
                    key={opt.value}
                    onClick={() =>
                      setSelectedUso(
                        selectedUso === opt.value
                          ? ''
                          : opt.value
                      )
                    }
                    className={`text-xs px-3 py-1.5 rounded border font-semibold transition-colors ${
                      selectedUso === opt.value
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-border text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {opt.label}
                  </button>

                ))}

              </div>

            </div>

            {/* =========================
                TIPO DE VEHÍCULO
            ========================= */}

            <div>

              <p className="text-[10px] font-display font-bold tracking-widest text-zinc-600 mb-2">
                TIPO DE VEHÍCULO
              </p>

              <div className="flex flex-wrap gap-1.5">

                {vehiculoOptions.map((opt) => (

                  <button
                    key={opt.value}
                    onClick={() =>
                      setSelectedVehiculo(
                        selectedVehiculo === opt.value
                          ? ''
                          : opt.value
                      )
                    }
                    className={`text-xs px-3 py-1.5 rounded border font-semibold transition-colors ${
                      selectedVehiculo === opt.value
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-border text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {opt.label}
                  </button>

                ))}

              </div>

            </div>

            {/* =========================
                MEDIDA
            ========================= */}

            <div>

              <p className="text-[10px] font-display font-bold tracking-widest text-zinc-600 mb-2">
                BUSCAR POR MEDIDA
              </p>

              <div className="grid grid-cols-3 gap-2 mb-2">

                {/* ANCHO */}

                <div>

                  <p className="text-[9px] text-zinc-700 font-mono text-center mb-1">
                    ANCHO
                  </p>

                  <select
                    value={selectedAncho}
                    onChange={(e) => {
                      setSelectedAncho(
                        e.target.value
                      )
                      setSizeSearched(false)
                    }}
                    className="w-full bg-zinc-950 border border-border rounded px-2 py-2 text-xs text-zinc-100 focus:outline-none focus:border-accent appearance-none text-center"
                  >

                    <option value="">
                      —
                    </option>

                    {anchoOptions.map((v) => (
                      <option
                        key={v}
                        value={v}
                      >
                        {v}
                      </option>
                    ))}

                  </select>

                </div>

                {/* PERFIL */}

                <div>

                  <p className="text-[9px] text-zinc-700 font-mono text-center mb-1">
                    PERFIL
                  </p>

                  <select
                    value={selectedPerfil}
                    onChange={(e) => {
                      setSelectedPerfil(
                        e.target.value
                      )
                      setSizeSearched(false)
                    }}
                    className="w-full bg-zinc-950 border border-border rounded px-2 py-2 text-xs text-zinc-100 focus:outline-none focus:border-accent appearance-none text-center"
                  >

                    <option value="">
                      —
                    </option>

                    {perfilOptions.map((v) => (
                      <option
                        key={v}
                        value={v}
                      >
                        {v}
                      </option>
                    ))}

                  </select>

                </div>

                {/* RIN */}

                <div>

                  <p className="text-[9px] text-zinc-700 font-mono text-center mb-1">
                    RIN
                  </p>

                  <select
                    value={selectedRin}
                    onChange={(e) => {
                      setSelectedRin(
                        e.target.value
                      )
                      setSizeSearched(false)
                    }}
                    className="w-full bg-zinc-950 border border-border rounded px-2 py-2 text-xs text-zinc-100 focus:outline-none focus:border-accent appearance-none text-center"
                  >

                    <option value="">
                      —
                    </option>

                    {rinOptions.map((v) => (
                      <option
                        key={v}
                        value={v}
                      >
                        {v}
                      </option>
                    ))}

                  </select>

                </div>

              </div>

              {/* BOTÓN BUSCAR MEDIDA */}

              {hasSizeInput && (

                <button
                  onClick={() =>
                    setSizeSearched(true)
                  }
                  className="w-full py-2.5 bg-accent hover:bg-accent-light text-white text-xs font-display font-bold tracking-widest rounded transition-colors flex items-center justify-center gap-2"
                >

                  <Search size={13} />

                  BUSCAR{' '}

                  {selectedAncho}

                  {selectedPerfil
                    ? `/${selectedPerfil}`
                    : ''}

                  {selectedRin
                    ? ` R${selectedRin}`
                    : ''}

                </button>

              )}

            </div>

          </div>

        </div>

      )}

      {/* =========================
          RESULTADOS
      ========================= */}

      <div className="px-4 pt-4 pb-2 flex items-center justify-between">

        <p className="text-zinc-600 text-xs">

          <span className="text-zinc-300 font-semibold">
            {grouped.length}
          </span>{' '}

          {grouped.length === 1 ? 'referencia' : 'referencias'}
          <span className="text-zinc-500">
            {' · '}{filtered.length} {filtered.length === 1 ? 'medida' : 'medidas'}
          </span>

          {selectedBrand && (

            <span className="text-zinc-500">

              {' · '}

              {
                brands.find(
                  (b) =>
                    b.id === selectedBrand
                )?.nombre
              }

            </span>

          )}

        </p>

        {(activeFilterCount > 0 ||
          query) && (

          <button
            onClick={clearAll}
            className="text-xs text-accent font-semibold"
          >
            Limpiar
          </button>

        )}

      </div>

      {/* =========================
          PRODUCTOS
      ========================= */}

      {grouped.length > 0 ? (

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 px-4 pb-6">

          {grouped.map((variants) => (

            <ProductCard
              key={getProductGroupKey(variants[0])}
              product={variants[0]}
              matchingVariants={variants}
              navigate={navigate}
            />

          ))}

        </div>

      ) : (

        <div className="flex flex-col items-center justify-center py-20 px-4 text-center">

          <div className="w-14 h-14 rounded-full bg-surface flex items-center justify-center mb-4">

            <Search
              size={22}
              className="text-dim"
            />

          </div>

          <h3 className="font-display text-xl font-bold text-zinc-400 tracking-widest mb-2">
            SIN RESULTADOS
          </h3>

          <p className="text-zinc-600 text-sm mb-4">
            No encontramos llantas con los filtros seleccionados.
          </p>

          <button
            onClick={clearAll}
            className="text-sm font-display font-bold text-accent tracking-widest"
          >
            LIMPIAR FILTROS
          </button>

        </div>

      )}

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