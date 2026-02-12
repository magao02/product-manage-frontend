"use server"

import { postProduct } from "@/infrastructure/http/products/postProduct.api"
import { Product, CreateProductInput } from "@/types/product"

export async function createProduct(
  input: CreateProductInput
): Promise<Product> {

  if (!input.name || input.price <= 0) {
    throw new Error("Invalid product")
  }

  const product: Product = {
    ...input,
    id: crypto.randomUUID()
  }

  return postProduct(product)
}