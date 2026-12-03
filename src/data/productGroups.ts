import { products } from './products'
import type { Product, Posicion } from '../types'

export function getProductGroupKey(product: Product): string {
  return JSON.stringify([
    product.marca.trim().toLowerCase(),
    product.modelo.trim().toLowerCase(),
    product.posicion,
  ])
}

export function sortMeasures(variants: readonly Product[]): Product[] {
  return [...variants].sort((a, b) =>
    a.medida.localeCompare(b.medida, 'es', { numeric: true }) ||
    a.id - b.id
  )
}

export function getProductVariants(product: Product): Product[] {
  const key = getProductGroupKey(product)
  return sortMeasures(products.filter((variant) => getProductGroupKey(variant) === key))
}

export function groupProducts(items: readonly Product[]): Product[][] {
  const groups = new Map<string, Product[]>()
  for (const product of items) {
    const key = getProductGroupKey(product)
    const group = groups.get(key)
    if (group) group.push(product)
    else groups.set(key, [product])
  }
  return [...groups.values()].map(sortMeasures)
}

const positionOrder: Record<Posicion, number> = {
  delantera: 0,
  trasera: 1,
  ambas: 2,
  'por-confirmar': 3,
  'por-medida': 4,
}

export function compareProductGroups(a: Product[], b: Product[]): number {
  return (
    a[0].marca.localeCompare(b[0].marca, 'es') ||
    a[0].modelo.localeCompare(b[0].modelo, 'es', { numeric: true }) ||
    positionOrder[a[0].posicion] - positionOrder[b[0].posicion]
  )
}

export function positionLabel(position: Posicion): string {
  if (position === 'por-confirmar') return 'por confirmar'
  if (position === 'por-medida') return 'por medida'
  if (position === 'ambas') return 'ambas'
  return position
}
