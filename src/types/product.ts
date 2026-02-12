export type Product = {
  id: string
  name: string
  category: string
  price: number
  description: string
  image: string
}

export type CreateProductInput = Omit<Product, "id">