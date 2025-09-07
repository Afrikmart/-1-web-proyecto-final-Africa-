import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center">
      <img src={product.image} alt={product.title} className="h-32 object-contain" />
      <h3 className="mt-2 font-semibold text-center">{product.title}</h3>
      <p className="text-blue-600 font-bold">${product.price}</p>
      <Link to={`/product/${product.id}`} className="mt-2 text-sm text-white bg-blue-500 px-2 py-1 rounded">
        Ver detalle
      </Link>
    </div>
  )
}
