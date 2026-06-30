// middleware.ts
import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  // 1. Instanciar el cliente de Supabase para el Middleware
  const supabase = createServerClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        // Primero actualizamos la petición entrante
        cookiesToSet.forEach(({ name, value, options }) =>
          request.cookies.set({ name, value, ...options })
        )
        
        // Creamos la respuesta UNA SOLA VEZ basada en la petición actualizada
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        })
        
        // Luego inyectamos todas las cookies en la respuesta saliente
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set({ name, value, ...options })
        )
      },
    },
  }
)

  // 2. Obtener el usuario actual de forma segura
  const { data: { user } } = await supabase.auth.getUser()

  const url = request.nextUrl.clone()

  // 3. Proteger rutas de Auth (Login / Registro)
  // Si el usuario ya está logueado, no debe poder volver a loguearse; lo mandamos al inicio
  if (user && (url.pathname.startsWith('/login') || url.pathname.startsWith('/registro'))) {
    url.pathname = '/'
    return NextResponse.redirect(url)
  }

  // 4. Proteger rutas privadas (Checkout / Cuenta / Panel)
  // Si NO está logueado e intenta entrar a estas rutas, lo mandamos al login
  const rutasPrivadas = ['/dashboard']
  const esRutaPrivada = rutasPrivadas.some(ruta => url.pathname.startsWith(ruta))

  if (!user && esRutaPrivada) {
    url.pathname = '/login'
    // Opcional: guardar la url a la que iba para redirigirlo después del login
    url.searchParams.set('next', request.nextUrl.pathname) 
    return NextResponse.redirect(url)
  }

  return response
}

// 5. Configurar el Matcher para evitar que el middleware se ejecute en imágenes o archivos estáticos
export const config = {
  matcher: [
    /*
     * Coincide con todas las rutas excepto las que empiezan por:
     * - _next/static (archivos estáticos)
     * - _next/image (optimización de imágenes)
     * - favicon.ico (icono de la pestaña)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
