import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email('Correo inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres')
})

export default function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const result = schema.safeParse(formData)
    if (!result.success) {
      setError(result.error.errors[0].message)
      return
    }
    localStorage.setItem('token', 'fake-jwt-token')
    navigate('/')
  }

  return (
    <div className="flex justify-center items-center min-h-screen">
      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded p-6 w-80">
        <h2 className="text-xl font-bold mb-4">Iniciar sesión</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <input type="email" name="email" placeholder="Correo" value={formData.email} onChange={handleChange} className="w-full mb-2 border p-2 rounded" />
        <input type="password" name="password" placeholder="Contraseña" value={formData.password} onChange={handleChange} className="w-full mb-2 border p-2 rounded" />
        <button type="submit" className="bg-blue-600 text-white w-full py-2 rounded">Entrar</button>
      </form>
    </div>
  )
}
