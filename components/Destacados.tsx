"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import ProductoCard, { Producto } from "./ProductoCard";

import "swiper/css";
import "swiper/css/navigation";

// 1. DECLARAMOS LA PUERTA DE ENTRADA (PROPS) PARA TYPESCRIPT
interface DestacadosProps {
  productos: Producto[];
}

// 2. RECIBIMOS LAS PRENDAS REALES DESDE EL HOME
export default function Destacados({ productos }: DestacadosProps) {
  
  // Validación de seguridad por si no hay productos activos o patrocinados aún
  if (!productos || productos.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-12 text-center text-gray-500">
        <p>No hay productos destacados disponibles en este momento.</p>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 relative group/section">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-black tracking-tight text-gray-900 uppercase">Destacados</h2>
        <div className="flex gap-2">
          <button id="destacados-prev" className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer select-none font-bold text-sm">‹</button>
          <button id="destacados-next" className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer select-none font-bold text-sm">›</button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation={{ prevEl: "#destacados-prev", nextEl: "#destacados-next" }}
        spaceBetween={16}
        slidesPerView={1.2}
        breakpoints={{
          480: { slidesPerView: 1.5 },
          640: { slidesPerView: 2.2 },
          768: { slidesPerView: 3.2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {/* 3. RECORREMOS LAS PRENDAS REALES EN LUGAR DEL MOCK */}
        {productos.map((prod) => (
          <SwiperSlide key={prod.id}>
            <ProductoCard producto={prod} tipo="destacados" />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
