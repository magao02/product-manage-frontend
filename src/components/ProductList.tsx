"use client"

import { useEffect, useMemo } from "react"
import { useProductsStore } from "@/store/product.store"
import { ProductCard } from "./ProductCard"
import { Pagination } from "./Pagination"
import { Product } from "@/types/product"
import { applyProductQuery } from "@/types/product.filters"

export function ProductList({ initial }: { initial: Product[] }) {

  const products = useProductsStore(s => s.products)
  const filter = useProductsStore(s => s.filter)
  const order = useProductsStore(s => s.order)
  const page = useProductsStore(s => s.page)
  const perPage = useProductsStore(s => s.perPage)
  const setProducts = useProductsStore(s => s.setProducts)

  useEffect(() => {
    setProducts(initial)
  }, [initial, setProducts])

  const items = useMemo(() => {
    const queried = applyProductQuery(products, filter, order)
    const start = (page - 1) * perPage
    return queried.slice(start, start + perPage)
  }, [products, filter, order, page, perPage])

  if (items.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        Nenhum produto encontrado
      </div>
    )
  }

  return (
    <>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {items.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <Pagination />
    </>
  )
}
