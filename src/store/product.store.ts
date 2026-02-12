import { create } from "zustand"
import { Product } from "@/types/product"
import {
  ProductFilter,
  SortOrder,
  applyProductQuery
} from "@/types/product.filters"

import { createProduct } from "@/actions/products/createProduct"
import { listProducts } from "@/actions/products/listProducts"

interface State {
  products: Product[]
  filter: ProductFilter
  order: SortOrder
  page: number
  perPage: number
  load(): Promise<void>
  add(input: Omit<Product, "id">): Promise<void>
  setFilter(f: ProductFilter): void
  setOrder(o: SortOrder): void
  setPage(p: number): void
  setProducts(p: Product[]): void
  getFilteredAndSorted(): Product[]
  getFilteredCount(): number
  getTotalPages(): number
  getVisible(): Product[]
}

export const useProductsStore = create<State>((set, get) => ({
  products: [],
  filter: {},
  order: "price_asc",
  page: 1,
  perPage: 3,


  async load() {
    const data = await listProducts()
    set({ products: data })
  },

  async add(input) {
    const created = await createProduct(input)

    set({
      products: [...get().products, created]
    })
  },

  setFilter(f) {
    set({
      filter: f,
      page: 1 
    })
  },

  setOrder(o) {
set({ order: o, page: 1 }) }, setPage(p) { const total = get().getTotalPages()
    const safe = Math.min(Math.max(1, p), total)

    set({ page: safe })
  },

  setProducts(p) {
    set({ products: p })
  },

  getFilteredAndSorted() {
    const { products, filter, order } = get()
    return applyProductQuery(products, filter, order)
  },

  getFilteredCount() {
    return get().getFilteredAndSorted().length
  },

  getTotalPages() {
    const total = get().getFilteredCount()
    const perPage = get().perPage

    return Math.max(1, Math.ceil(total / perPage))
  },

  getVisible() {
    const { page, perPage } = get()

    const all = get().getFilteredAndSorted()

    const start = (page - 1) * perPage

    return all.slice(start, start + perPage)
  }

}))
