import { serverClients } from "@/lib/supabase/server"; // Importación exacta de tu función de servidor
import { Suspense } from "react";

import Hero from "@/components/Hero";
import Nuevos from "@/components/Nuevos";
import Destacados from "@/components/Destacados";
import BanerPromocional from "@/components/BanerPromocional";
import MasVendidos from "@/components/MasVendidos";
import Ofertas from "@/components/Ofertas";
import Suscribete from "@/components/Suscribete";

// Componente Skeleton visual para la carga progresiva con Suspense
function CarruselSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-pulse">
      <div className="h-8 bg-gray-200 w-48 rounded mb-8"></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="aspect-[4/5] bg-gray-100 rounded-2xl"></div>
        ))}
      </div>
    </div>
  );
}

export default async function Home() {
  // Inicializamos tu cliente de servidor asíncrono
  const supabase = await serverClients();

  // EJECUCIÓN EN PARALELO: Lanza todas las consultas al mismo tiempo en Supabase
  const [nuevosQuery, destacadosQuery, masVendidosQuery, ofertasQuery] = await Promise.all([
    // 1. NUEVOS: Ordenados por fecha de creación de forma descendente
    supabase
      .from("productos")
      .select("*")
      .eq("estado_visibilidad", "activo")
      .eq("estado_aprobacion", "aprobado")
      .order("fecha_creacion", { ascending: false })
      .limit(12),

    // 2. DESTACADOS: Prioridad multinivel (Primero los patrocinados/true, luego desempatados por likes)
    supabase
      .from("productos")
      .select("*")
      .eq("estado_visibilidad", "activo")
      .eq("estado_aprobacion", "aprobado")
      .order("es_destacado", { ascending: false }) // Los TRUE van arriba en el Swiper automáticamente
      .order("total_likes", { ascending: false })   // Los más populares dentro y fuera de la pauta
      .limit(12),

    // 3. MÁS VENDIDOS: Basado temporalmente en la popularidad por likes
    supabase
      .from("productos")
      .select("*")
      .eq("estado_visibilidad", "activo")
      .eq("estado_aprobacion", "aprobado")
      .order("total_likes", { ascending: false })
      .limit(12),

    // 4. OFERTAS: Filtrado estricto por descuento activo, ordenado por los descuentos más agresivos
    supabase
      .from("productos")
      .select("*")
      .eq("estado_visibilidad", "activo")
      .eq("estado_aprobacion", "aprobado")
      .eq("tiene_descuento", true)
      .order("porcentaje_descuento", { ascending: false })
      .limit(12),
  ]);

  // Extraemos los datos asignando un array vacío de seguridad en caso de que alguna consulta falle
  const productosNuevos = nuevosQuery.data || [];
  const productosDestacados = destacadosQuery.data || [];
  const productosMasVendidos = masVendidosQuery.data || [];
  const productosOfertas = ofertasQuery.data || [];

  return (
    <>
      <Hero />

      {/* Uso de Suspense para renderizado progresivo instantáneo */}
      <Suspense fallback={<CarruselSkeleton />}>
        <Nuevos productos={productosNuevos} />
      </Suspense>

      <Suspense fallback={<CarruselSkeleton />}>
        <Destacados productos={productosDestacados} />
      </Suspense>

      <BanerPromocional />

      <Suspense fallback={<CarruselSkeleton />}>
        <MasVendidos productos={productosMasVendidos} />
      </Suspense>

      <Suspense fallback={<CarruselSkeleton />}>
        <Ofertas productos={productosOfertas} />
      </Suspense>

      <Suscribete />
    </>
  );
}

