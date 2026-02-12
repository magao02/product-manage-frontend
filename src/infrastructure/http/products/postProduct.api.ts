import { Product } from "@/types/product"

export async function postProduct(
  input: Omit<Product, "id">
): Promise<Product> {

  const res = await fetch("https://api.example.com/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  })

  if (!res.ok) throw new Error("Failed to create")

  return res.json()
}