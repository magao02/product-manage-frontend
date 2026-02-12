import { Product } from "./product"

export interface ProductFilter {
  name?: string
  minPrice?: number
  maxPrice?: number
}

export type SortOrder = "price_asc" | "price_desc"

export function applyProductQuery(
  products: Product[],
  filter: ProductFilter,
  order: SortOrder
) {
  let result = [...products]

  if (filter.name) {
    const q = filter.name.toLowerCase()
    result = result.filter(p => p.name.toLowerCase().includes(q))
  }

  const minPrice = filter.minPrice
  if (minPrice !== undefined) {
    result = result.filter(p => p.price >= minPrice)
  }

  const maxPrice = filter.maxPrice
  if (maxPrice !== undefined) {
    result = result.filter(p => p.price <= maxPrice)
  }

  if (order === "price_asc")
    result.sort((a,b)=>a.price-b.price)

  if (order === "price_desc")
    result.sort((a,b)=>b.price-a.price)

  return result
}