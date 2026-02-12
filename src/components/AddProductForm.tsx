"use client"

import { useState } from "react"
import { useProductsStore } from "@/store/product.store"
import { Product } from "@/types/product"

export function AddProductForm() {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<Omit<Product, "id">>({
    name: "",
    category: "",
    price: 0,
    description: "",
    image: "",
  })
  const [error, setError] = useState<string | null>(null)

  const addProduct = useProductsStore(s => s.add)

  const isValidUrl = (url: string) => {
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.image && !isValidUrl(form.image)) {
      setError("A URL da imagem é inválida")
      return
    }
    setError(null)
    await addProduct(form)
    setForm({ name: "", category: "", price: 0, description: "", image: "" })
    setOpen(false)
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg shadow-md hover:bg-indigo-700 transition"
      >
        Adicionar Produto
      </button>

      {open && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 z-10 transform transition-all scale-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Novo Produto</h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col">
                <label className="text-gray-600 mb-1 font-medium">Nome</label>
                <input
                  type="text"
                  placeholder="Nome do produto"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-gray-600 mb-1 font-medium">Categoria</label>
                <input
                  type="text"
                  placeholder="Categoria do produto"
                  value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-gray-600 mb-1 font-medium">Preço</label>
                <input
                  type="number"
                  placeholder="Preço em R$"
                  value={form.price}
                  onChange={e => setForm(f => ({ ...f, price: Number(e.target.value) }))}
                  className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="text-gray-600 mb-1 font-medium">Descrição</label>
                <textarea
                  placeholder="Descrição do produto"
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition resize-none h-24"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-gray-600 mb-1 font-medium">URL da Imagem</label>
                <input
                  type="text"
                  placeholder="https://exemplo.com/imagem.jpg"
                  value={form.image}
                  onChange={e => setForm(f => ({ ...f, image: e.target.value }))}
                  className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                />
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <div className="flex gap-3 mt-4">
                <button
                  type="submit"
                  className="flex-1 px-5 py-3 bg-green-600 text-white font-medium rounded-lg shadow hover:bg-green-700 transition"
                >
                  Salvar
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex-1 px-5 py-3 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}