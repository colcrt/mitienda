"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import ProductoCard, { Producto } from "./ProductoCard";

import "swiper/css";
import "swiper/css/navigation";

// 1. DEFINIMOS LA INTERFAZ DE PROPS PARA QUE TYPESCRIPT ENTIENDA EL HOME
interface MasVendidosProps {
  productos: Producto[];
}

// 2. REEMPLAZAMOS LOS MOCKS ESTÁTICOS PASANDO EL ARREGLO REAL
export default function MasVendidos({ productos }: MasVendidosProps) {
  
  // Condicional de seguridad amigable (así no desaparece feo si la DB está vacía)
  if (!productos || productos.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-12 text-center text-gray-400 border border-dashed border-gray-100 rounded-2xl">
        <p className="text-sm">Buscando prendas más populares...</p>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 relative group/section">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-black tracking-tight text-gray-900 uppercase">Más Vendidos</h2>
        <div className="flex gap-2">
          {/* Conservamos tus IDs de navegación únicos mv-prev y mv-next */}
          <button id="mv-prev" className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer select-none font-bold text-sm">‹</button>
          <button id="mv-next" className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer select-none font-bold text-sm">›</button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation={{ prevEl: "#mv-prev", nextEl: "#mv-next" }}
        spaceBetween={16}
        slidesPerView={1.2}
        breakpoints={{
          480: { slidesPerView: 1.5 },
          640: { slidesPerView: 2.2 },
          768: { slidesPerView: 3.2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {/* 3. MAPEAMOS LOS PRODUCTOS REALES PROVENIENTES DE SUPABASE */}
        {productos.map((prod) => (
          <SwiperSlide key={prod.id}>
            <ProductoCard producto={prod} tipo="mas-vendidos" />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

