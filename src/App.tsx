import { useState, useCallback } from 'react'
import Catalog from './pages/Catalog'
import ProductDetail from './pages/ProductDetail'
import type { Product, NavigateFn } from './types'

type Page = 'catalog' | 'product'

export default function App() {
  const [page, setPage] = useState<Page>('catalog')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [catalogBrand, setCatalogBrand] = useState('')
  const [catalogQuery, setCatalogQuery] = useState('')

  const navigate: NavigateFn = useCallback((target, opts = {}) => {
    if (opts.product) setSelectedProduct(opts.product)
    if (opts.brand !== undefined) setCatalogBrand(opts.brand)
    if (opts.query !== undefined) setCatalogQuery(opts.query)
    if (target === 'catalog' || target === 'product') {
      setPage(target)
    }
  }, [])

  const goBack = useCallback(() => setPage('catalog'), [])

  return (
    <div className="h-screen flex flex-col bg-zinc-950 text-zinc-100 overflow-hidden">
      <main key={page} className="flex-1 overflow-y-auto">
        {page === 'catalog' && (
          <Catalog
            navigate={navigate}
            initialBrand={catalogBrand}
            initialQuery={catalogQuery}
          />
        )}
        {page === 'product' && selectedProduct && (
          <ProductDetail product={selectedProduct} navigate={navigate} onBack={goBack} />
        )}
      </main>
    </div>
  )
}
