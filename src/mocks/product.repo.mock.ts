import { Product } from "@/types/product"

const db: Product[] = [
  {
    id: "1",
    name: "Mouse Gamer",
    category: "Periférico",
    price: 120,
    description: "RGB",
    image: "https://m.media-amazon.com/images/I/51AVGfhKbOL._AC_UF894,1000_QL80_.jpg"
  },
  {
    id: "2",
    name: "Teclado Mecânico",
    category: "Periféricos",
    price: 350,
    description: "Switch azul",
    image: "https://m.media-amazon.com/images/I/51AVGfhKbOL._AC_UF894,1000_QL80_.jpg"
  },
  {
    id: "3",
    name: "Monitor 24\"",
    category: "Monitores",
    price: 800,
    description: "Full HD",
    image: "https://m.media-amazon.com/images/I/51AVGfhKbOL._AC_UF894,1000_QL80_.jpg"
  },
  {
    id: "4",
    name: "Headset Gamer",
    category: "Periféricos",
    price: 200,
    description: "Surround 7.1",
    image: "https://m.media-amazon.com/images/I/51AVGfhKbOL._AC_UF894,1000_QL80_.jpg"
  },
  {
    id: "5",
    name: "Placa de Vídeo",
    category: "Componentes",
    price: 1500,
    description: "8GB GDDR6",
    image: "https://m.media-amazon.com/images/I/51AVGfhKbOL._AC_UF894,1000_QL80_.jpg"
  }

  
  
]

export const productRepo = {
  async list(): Promise<Product[]> {
    return db
  },

  async create(p: Product): Promise<Product> {
    db.push(p)
    return p
  }
}
