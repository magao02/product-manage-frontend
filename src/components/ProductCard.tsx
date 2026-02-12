import { Product } from "@/types/product"
import Image from "next/image"
export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition-shadow p-4 flex flex-col">
      <div className="relative w-full h-40 md:h-48 overflow-hidden rounded-lg mb-4 flex items-center justify-center">
        <Image
          src={product.image}
          alt={product.name}
          className="object-contain w-full h-full"
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      <div className="flex-1 flex flex-col">
        <h2 className="text-lg font-semibold mb-1 line-clamp-1">{product.name}</h2>
        <p className="text-sm text-gray-500 mb-1 line-clamp-1">{product.category}</p>
        <p className="text-green-600 font-bold mb-2">R$ {product.price}</p>
        <p className="text-gray-700 text-sm line-clamp-3">{product.description}</p>
      </div>
    </div>
  )
}