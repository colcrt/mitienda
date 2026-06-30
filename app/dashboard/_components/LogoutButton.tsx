'use client'

import { browserClients } from '@/lib/supabase/client'
import { useState } from 'react'

export default function LogoutButton() {
  const [loading, setLoading] = useState(false)

  const handleLogout = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    
    if (loading) return

    setLoading(true)

    try {
      const db = browserClients()

      const { error } = await db.auth.signOut()

      if (error) {
        console.error('Error al cerrar sesión:', error.message)
        setLoading(false)
        return
      }

      window.location.href = '/'
    } catch (error) {
      console.error('Error inesperado al cerrar sesión:', error)
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className=" flex items-center justify-center gap-2
  w-full
  bg-gradient-to-r from-red-600 to-rose-600
  text-white text-sm
  py-2.5 rounded-xl my-2
  shadow-md
  cursor-pointer
  hover:-translate-y-0.5 
  transition-all duration-200"
    >
      {loading ? 'Cerrando sesión...' : 'Cerrar sesión'}
    </button>
  )
}