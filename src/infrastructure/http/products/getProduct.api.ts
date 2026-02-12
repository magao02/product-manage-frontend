import { Product } from "@/types/product"

export async function list(): Promise<Product[]> {
  const res = await fetch("https://api.example.com/api/products", {
    cache: "no-store"
  })

  if (!res.ok) throw new Error("Failed to fetch products")

  return res.json()
}