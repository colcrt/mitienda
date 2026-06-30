"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingCart, Bell, User } from 'lucide-react'
import LogoutButton from "@/app/dashboard/_components/LogoutButton"

interface HeaderMovilProps {
  userEmail: string | undefined
}

export default function HeaderMovil({ userEmail }: HeaderMovilProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Botón Hamburguesa que abre el menú lateral */}
      <button 
        onClick={() => setIsOpen(true)}
        className="md:hidden px-3 py-2 border rounded-lg text-gray-600 border-gray-400 shrink-0 cursor-pointer select-none"
      >
        ☰
      </button>

      {/* CONTENEDOR TOTAL DEL DESPLEGABLE (Fondo oscuro + Panel lateral) */}
      <div className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ${isOpen ? "visible" : "invisible"}`}>
        
        {/* FONDO OSCURO DETRÁS (Overlay) - Se desvanece suavemente */}
        <div 
          onClick={() => setIsOpen(false)}
          className={`absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* PANEL LATERAL INTERACTIVO - Se desliza desde la derecha */}
        <div className={`absolute top-0 right-0 h-full w-4/5 max-w-sm bg-white shadow-2xl p-6 flex flex-col justify-between transform transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}>
          
          {/* PARTE SUPERIOR: Título del menú y botón de cerrar */}
          <div>
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl font-black tracking-tight text-blue-600">ORVYN</span>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 text-gray-500 hover:text-black text-xl font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* ENLACES DE NAVEGACIÓN */}
            <nav className="flex flex-col space-y-4">
              <Link href="/" onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-800 hover:text-blue-600 transition-colors">Inicio</Link>
              <Link href="/about" onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-800 hover:text-blue-600 transition-colors">Quienes Somos</Link>
              <Link href="/buscar" onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-800 hover:text-blue-600 transition-colors">Buscar</Link>
              
              <div className="border-t pt-4 my-2">
                {userEmail ? (
                  <div className="space-y-3">
                    <p className="text-xs text-gray-400 font-medium">Hola:</p>
                    <p className="text-sm font-semibold text-gray-700 truncate">{userEmail}</p>
                    <Link 
                      href="/dashboard" 
                      onClick={() => setIsOpen(false)} 
                      className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold py-2.5 rounded-xl shadow-md"
                    >
                      <span>Mi Cuenta</span>
                      <User className="w-5 h-5 shrink-0" />
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-3">
                    <Link href="/login" onClick={() => setIsOpen(false)} className="text-center border border-gray-300 text-gray-700 font-semibold py-2.5 rounded-xl hover:bg-gray-50 transition-colors">Login</Link>
                    <Link href="/registro" onClick={() => setIsOpen(false)} className="text-center bg-blue-600 text-white font-semibold py-2.5 rounded-xl hover:bg-blue-700 transition-colors">Registro</Link>
                  </div>
                )}
                {userEmail && <LogoutButton />}
              </div>
            </nav>
          </div>

          {/* PARTE INFERIOR: Carrito y Notificaciones fijadas abajo */}
          <div className="border-t pt-4 flex items-center justify-around text-gray-600">
            <Link 
              href="/cart" 
              onClick={() => setIsOpen(false)} 
              className="text-gray-600 hover:text-blue-600 flex flex-col items-center gap-1 text-sm font-medium transition-colors"
            >
              <ShoppingCart className="w-5 h-5 shrink-0" />
              <span>Carrito (2)</span>
            </Link>

            {/* Alertas Móvil */}
            <Link 
              href="/notificaciones" 
              onClick={() => setIsOpen(false)} 
              className="text-gray-600 hover:text-blue-600 flex flex-col items-center gap-1 text-sm font-medium transition-colors"
            >
              <Bell className="w-5 h-5 shrink-0" />
              <span>Alertas (3)</span>
            </Link>
          </div>

        </div>
      </div>
    </>
  )
}
