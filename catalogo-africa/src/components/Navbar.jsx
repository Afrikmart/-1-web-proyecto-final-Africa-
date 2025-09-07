import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  const isLoggedIn = !!localStorage.getItem('token')

  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between">
      <Link to="/" className="font-bold text-xl">Catálogo África</Link>
      <div>
        {isLoggedIn ? (
          <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded">
            Cerrar sesión
          </button>
        ) : (
          <Link to="/login" className="bg-green-500 px-3 py-1 rounded">
            Iniciar sesión
          </Link>
        )}
      </div>
    </nav>
  )
}
