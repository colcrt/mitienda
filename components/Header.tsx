import Link from 'next/link'
import { serverClients } from '@/lib/supabase/server'
import HeaderMovil from './HeaderMovil' // Importamos el componente interactivo móvil
import { Sparkle, ShoppingCart, Bell, User, Search } from 'lucide-react'


async function Header(){
    const db = await serverClients()
    const { data: { user } } = await db.auth.getUser()

    return (
        // Añadimos 'relative' para que el menú desplegable móvil se posicione correctamente abajo
        <header className="sticky top-0 z-50 w-full relative"> 

  {/* TOP BAR */}
  <div className="bg-black text-white text-sm w-full">
    <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2">
      <div className="flex items-center gap-2 overflow-hidden mr-2">
        <Sparkle className="text-blue-400 shrink-0 w-5 h-5" />
        <p className="truncate text-gray-200 text-xs sm:text-sm">
          Envío gratis en compras superiores a $180.000
        </p>
      </div>

      {/* Links derecha Desktop */}
      <div className="hidden md:flex items-center gap-6 text-gray-300">
        <Link href="/buscar" className="hover:text-white transition">Buscar</Link>
        <Link href="/about" className="hover:text-white transition">Quienes Somos</Link>
        
        {user ? (
          <>
            <span className="text-gray-400 text-xs truncate max-w-[150px]">
              Hola, {user.email}
            </span>
            <Link href="/dashboard" className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-[11px] tracking-wider font-bold px-3 py-1 rounded-md transition shadow-sm">
              <span>Mi Cuenta</span><User className="w-5 h-5" />
            </Link>
          </>
        ) : (
          <>
            <Link href="/login" className="hover:text-white transition">Login</Link>
            <Link href="/registro" className="hover:text-white transition">Registro</Link>
          </>
        )}
      </div>
    </div>
  </div>

  {/* NAV PRINCIPAL */}
  <div className="bg-white shadow-[0_4px_18px_rgba(0,0,0,0.08)] border-b border-gray-200 w-full">
    <div className="max-w-7xl flex items-center gap-3 md:gap-6 px-4 py-4">

      {/* Logo */}
      <Link href="/" className="text-2xl font-black tracking-tight text-blue-600 shrink-0">
        ORVYN
      </Link>

      <nav className="hidden md:flex items-center gap-5 shrink-0"></nav>

      {/* Buscador Estilo Deportivo Elegante con Esquinas Más Redondeadas */}
<div className="flex-1 min-w-0 max-w-2xl mx-auto px-2">
  <form className="group flex items-center overflow-hidden rounded-2xl border border-gray-200 bg-gray-100/70 px-4 py-1.5 focus-within:bg-white focus-within:border-blue-600 focus-within:ring-4 focus-within:ring-blue-600/10 focus-within:shadow-[0_4px_20px_rgba(37,99,235,0.06)] transition-all duration-300 ease-out">
    
    <input
      type="search"
      placeholder="Busca productos, marcas o colecciones..."
      className="flex-1 min-w-0 bg-transparent pl-2 pr-4 py-2 outline-none text-sm text-gray-800 placeholder-gray-400 font-sans italic font-light"
    />

    <button 
      type="submit"
      className="text-gray-400 group-focus-within:text-blue-600 hover:scale-105 transition-all duration-200 p-2 flex items-center justify-center shrink-0 cursor-pointer select-none"
    >
      {/* 2. El componente Search reemplaza por completo tu etiqueta <svg> */}
      <Search className="w-4 h-4 stroke-[2.2]" />
    </button>
  </form>
</div>



      <div className="hidden md:block h-10 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent shadow-sm" />

      {/* Acciones Desktop */}
      <div className="hidden md:flex items-center gap-6 shrink-0">
        <Link href="/cart" className="relative text-gray-700 hover:text-blue-600 transition-colors duration-200 block">
          <ShoppingCart className="w-6 h-6 stroke-[2]" />
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
            2
          </span>
        </Link>

        <Link href="/notificaciones" className="relative text-gray-700 hover:text-blue-600 transition-colors duration-200 block">
          <Bell className="w-6 h-6 stroke-2" />
          <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
            3
          </span>
        </Link>
      </div>

      {/* REEMPLAZO: El botón nativo viejo ahora es nuestro componente interactivo */}
      <HeaderMovil userEmail={user?.email} />

    </div>
  </div>
</header>
    )
}

export default Header


