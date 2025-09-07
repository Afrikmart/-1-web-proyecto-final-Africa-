import React, { useEffect, useState, useMemo } from 'react'
import ProductCard from '../components/ProductCard'
import { getProducts } from '../services/api'

export default function Home() {
  const [products, setProducts] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    getProducts().then(setProducts)
  }, [])

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return products.filter(p => p.title.toLowerCase().includes(q))
  }, [products, query])

  const sortedProducts = useMemo(() => {
    return [...filtered].sort((a, b) => a.price - b.price)
  }, [filtered])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Catálogo de Productos</h1>
      <input
        placeholder="Buscar productos..."
        className="mb-4 p-2 border rounded w-full max-w-md"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {sortedProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
