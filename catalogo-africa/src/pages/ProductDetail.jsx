import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProduct } from '../services/api'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    getProduct(id).then(setProduct)
  }, [id])

  if (!product) return <p>Cargando...</p>

  return (
    <div className="bg-white shadow-md rounded p-6 max-w-md mx-auto">
      <img src={product.image} alt={product.title} className="h-40 object-contain mx-auto" />
      <h2 className="text-xl font-bold mt-4">{product.title}</h2>
      <p className="text-gray-700 mt-2">{product.description}</p>
      <p className="text-blue-600 font-bold mt-2">${product.price}</p>
    </div>
  )
}
