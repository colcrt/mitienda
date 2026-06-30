"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import ProductoCard, { Producto } from "./ProductoCard";

import "swiper/css";
import "swiper/css/navigation";

// 1. DECLARAMOS LA INTERFAZ DE PROPS PARA SINCRONIZAR EL HOME
interface OfertasProps {
  productos: Producto[];
}

// 2. RECIBIMOS LAS PRENDAS CON DESCUENTO DESDE EL HOME
export default function Ofertas({ productos }: OfertasProps) {
  
  // Validación de seguridad para que no falle si no hay rebajas activas
  if (!productos || productos.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-12 text-center text-gray-400 border border-dashed border-gray-100 rounded-2xl">
        <p className="text-sm">Buscando las mejores ofertas...</p>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 relative group/section">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-black tracking-tight text-gray-900 uppercase">Oferta Especial</h2>
        <div className="flex gap-2">
          {/* Conservamos tus IDs de navegación únicos ofertas-prev y ofertas-next */}
          <button id="ofertas-prev" className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer select-none font-bold text-sm">‹</button>
          <button id="ofertas-next" className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-pointer select-none font-bold text-sm">›</button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation={{ prevEl: "#ofertas-prev", nextEl: "#ofertas-next" }}
        spaceBetween={16}
        slidesPerView={1.2}
        loop={productos.length >= 4} // Modificación inteligente: activa el bucle infinito sólo si hay suficientes tarjetas para rellenar el carrusel
        breakpoints={{
          480: { slidesPerView: 1.5 },
          640: { slidesPerView: 2.2 },
          768: { slidesPerView: 3.2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {/* 3. RECORREMOS LAS PRENDAS EN DESCUENTO DE SUPABASE */}
        {productos.map((prod) => (
          <SwiperSlide key={prod.id}>
            <ProductoCard producto={prod} tipo="ofertas" />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

