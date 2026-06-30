"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import ProductoCard, { Producto } from "./ProductoCard";

import "swiper/css";
import "swiper/css/navigation";

// 1. DECLARAMOS LA INTERFAZ DE PROPS PARA CONECTAR EL HOME
interface NuevosProps {
  productos: Producto[];
}

// 2. RECIBIMOS LAS PRENDAS REALES DESDE EL HOME
export default function Nuevos({ productos }: NuevosProps) {
  
  // Validación de seguridad para la carga inicial de stock nuevo
  if (!productos || productos.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-12 text-center text-gray-400 border border-dashed border-gray-100 rounded-2xl">
        <p className="text-sm">Preparando los últimos lanzamientos urbanos...</p>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 relative group/section">
      
      {/* Encabezado con título y botones de navegación independientes */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-gray-900 uppercase">Lanzamientos de Temporada</h2>
          <p className="text-xs text-gray-500 mt-1">Lo último en tendencia urbana recién llegado al stock.</p>
        </div>
        <div className="flex gap-2">
          {/* Conservamos tus IDs únicos nuevos-prev y nuevos-next */}
          <button id="nuevos-prev" className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer select-none font-bold text-sm">‹</button>
          <button id="nuevos-next" className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer select-none font-bold text-sm">›</button>
        </div>
      </div>

      {/* Carrusel Swiper */}
      <Swiper
        modules={[Navigation]}
        navigation={{ prevEl: "#nuevos-prev", nextEl: "#nuevos-next" }}
        spaceBetween={16}
        slidesPerView={1.2}
        breakpoints={{
          480: { slidesPerView: 1.5 },
          640: { slidesPerView: 2.2 },
          768: { slidesPerView: 3.2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {/* 3. RECORREMOS LOS PRODUCTOS REALES DE SUPABASE */}
        {productos.map((prod) => (
          <SwiperSlide key={prod.id}>
            {/* Invocamos la tarjeta maestra con el tipo "nuevos" */}
            <ProductoCard producto={prod} tipo="nuevos" />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
