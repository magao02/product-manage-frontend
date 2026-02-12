"use client"

import { useProductsStore } from "@/store/product.store"

export function Filters() {
  const setFilter = useProductsStore(s => s.setFilter)
  const setOrder = useProductsStore(s => s.setOrder)
  const order = useProductsStore(s => s.order)

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4 p-4 bg-gray-50 rounded-lg shadow-sm">
      
      <div className="flex flex-col flex-1">
        <label htmlFor="filter-name" className="sr-only">
          Filtrar por nome
        </label>
        <input
          id="filter-name"
          type="text"
          placeholder="Buscar por nome"
          className="px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
          onChange={e => setFilter({ name: e.target.value })}
        />
      </div>

      <div className="flex gap-2">
        <input
          type="number"
          placeholder="Min"
          className="w-28 px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
          onChange={e => setFilter({ minPrice: Number(e.target.value) })}
        />
        <input
          type="number"
          placeholder="Max"
          className="w-28 px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
          onChange={e => setFilter({ maxPrice: Number(e.target.value) })}
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="sort-order" className="sr-only">Ordenar</label>
        <select
          id="sort-order"
          value={order}
          onChange={e => setOrder(e.target.value as any)}
          className="w-36 px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
        >
          <option value="price_asc">Preço ↑</option>
          <option value="price_desc">Preço ↓</option>
          <option value="name_asc">Nome A-Z</option>
          <option value="name_desc">Nome Z-A</option>
        </select>
      </div>
    </div>
  )
}