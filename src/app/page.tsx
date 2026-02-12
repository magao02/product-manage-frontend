import { listProducts } from "@/actions/products/listProducts"
import { AddProductForm } from "@/components/AddProductForm"
import { Filters } from "@/components/ProductFilters"
import { ProductList } from "@/components/ProductList"

export default async function Home() {
  const initial = await listProducts()

  return (
    <main className="p-8 space-y-8">
      <Filters />
      <AddProductForm />
      <ProductList initial={initial} />
    </main>
  )
}