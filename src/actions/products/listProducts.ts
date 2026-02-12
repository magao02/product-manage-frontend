"use server"

import { list } from "@/infrastructure/http/products/getProduct.api"

import { Product } from "@/types/product"
export async function listProducts(): Promise<Product[]> { return list() }