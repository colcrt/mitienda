"use client";

import { useState } from "react";
import Link from "next/link";
// IMPORTACIÓN DE LOS ICONOS DE LUCIDE REACT
import { Flame, Sparkles, Star, Heart, ChevronRight, Share2, ExternalLink } from "lucide-react";

// 1. DEFINICIÓN DE LOS DATOS REALES DE SUPABASE (ACTUALIZADO)
export interface Producto {
  id: string;
  titulo: string;
  slug: string;                  // Nuevo: Reemplaza al ID en las URLs para SEO
  link_afiliado?: string | null;  // Nuevo: Almacena el enlace de afiliados de Amazon
  precio_original: number;   
  precio_final: number;      
  porcentaje_descuento?: number; 
  tiene_descuento: boolean;  
  imagenes: string[];        
}

// 2. CONFIGURACIÓN DE LAS PROPIEDADES (PROPS)
interface ProductoCardProps {
  producto: Producto;
  tipo: "destacados" | "mas-vendidos" | "ofertas" | "nuevos";
}

export default function ProductoCard({ producto, tipo }: ProductoCardProps) {
  const [isFavorito, setIsFavorito] = useState(false);

  // Formateador automático a pesos colombianos (Ej: $120.000)
  const formatoPrecio = (valor: number) => 
    new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(valor);

  // Obtenemos de forma segura la primera imagen del array de Supabase, o un fallback si no tiene
  const imagenPrincipal = producto.imagenes && producto.imagenes.length > 0 
    ? producto.imagenes[0] 
    : "https://placeholder.com";

  // Evaluamos si el producto actual es un enlace externo afiliado o una prenda local
  const esAmazon = Boolean(producto.link_afiliado);

  return (
    <article 
      className={`group relative bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 ease-out flex flex-col h-full border ${
        tipo === "destacados" 
          ? "border-blue-600 shadow-[0_4px_24px_rgba(37,99,235,0.08)] hover:border-blue-700" 
          : "border-gray-100 hover:border-gray-200"
      }`}
    >
      
      {/* ==================================================================== */}
      {/* ZONE 1: CONTENEDOR DE IMAGEN (Cliqueable para ir al detalle o Amazon)   */}
      {/* ==================================================================== */}
      <div className="relative overflow-hidden aspect-[4/5] bg-gray-50 shrink-0 block">
        {esAmazon ? (
          // Si es de Amazon, el clic en la imagen redirige al exterior en pestaña nueva
          <a 
            href={producto.link_afiliado!} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-full h-full block cursor-pointer"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" 
              src={imagenPrincipal} 
              alt={producto.titulo}
              loading="lazy"
            />
          </a>
        ) : (
          // Si es local, redirige internamente usando el nuevo formato SLUG de SEO
          <Link 
            href={`/productos/${producto.slug}`} 
            className="w-full h-full block cursor-pointer"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" 
              src={imagenPrincipal} 
              alt={producto.titulo}
              loading="lazy"
            />
          </Link>
        )}

        {/* ---------------------------------------------------------------- */}
        {/* ETIQUETAS DINÁMICAS SEGÚN SECCIÓN                                */}
        {/* ---------------------------------------------------------------- */}
        {tipo === "ofertas" && producto.porcentaje_descuento && (
          <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-md shadow-xs pointer-events-none">
            -{producto.porcentaje_descuento}%
          </span>
        )}

        {tipo === "mas-vendidos" && (
          <span className="absolute top-3 left-3 bg-amber-500 text-white text-[10px] uppercase tracking-wider font-black px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1 pointer-events-none">
            <Flame className="w-3.5 h-3.5 fill-white" /> TOP
          </span>
        )}

        {tipo === "destacados" && (
          <span className="absolute top-3 left-3 bg-indigo-600 text-white text-[10px] uppercase tracking-wider font-black px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1 pointer-events-none">
            <Star className="w-3.5 h-3.5 fill-white" />
          </span>
        )}

        {tipo === "nuevos" && (
          <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] uppercase tracking-wider font-black px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1 pointer-events-none">
            <Sparkles className="w-3.5 h-3.5 fill-white" />
          </span>
        )}

        {/* Botón Corazón (Like) */}
        <button 
          onClick={() => setIsFavorito(!isFavorito)}
          className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-xs hover:bg-white p-2.5 rounded-full shadow-md transition-all duration-200 cursor-pointer select-none active:scale-90"
          title="Guardar en favoritos"
        >
          <Heart 
            className={`w-4 h-4 transition-colors stroke-2 ${
              isFavorito 
                ? "text-red-500 fill-red-500" 
                : "text-gray-600 hover:text-red-500"
            }`} 
          />
        </button>
      </div>

      {/* ==================================================================== */}
      {/* ZONE 2: CUERPO DE INFORMACIÓN UNIFICADA (Título y Precios)           */}
      {/* ==================================================================== */}
      <div className="p-4 flex flex-col justify-between flex-1 gap-4">
        <div>
          {/* Título de la prenda adaptable */}
          {esAmazon ? (
            <a href={producto.link_afiliado!} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 block transition-colors">
              <h3 className="font-semibold text-gray-900 text-sm tracking-tight line-clamp-1">{producto.titulo}</h3>
            </a>
          ) : (
            <Link href={`/productos/${producto.slug}`} className="hover:text-blue-600 block transition-colors">
              <h3 className="font-semibold text-gray-900 text-sm tracking-tight line-clamp-1">{producto.titulo}</h3>
            </Link>
          )}
          
          <div className="mt-1.5">
            {producto.tiene_descuento ? (
              <div className="flex items-baseline gap-2">
                <span className="text-red-600 font-extrabold text-base">{formatoPrecio(producto.precio_final)}</span>
                <span className="text-xs text-gray-400 line-through font-medium">{formatoPrecio(producto.precio_original)}</span>
              </div>
            ) : (
              <p className="text-blue-600 font-extrabold text-base">{formatoPrecio(producto.precio_original)}</p>
            )}
          </div>
        </div>

        {/* ==================================================================== */}
        {/* ZONE 3: BOTONERA DE ACCIÓN DINÁMICA DE LA TARJETA                    */}
        {/* ==================================================================== */}
        <div className="flex items-center gap-2 pt-1 border-t border-gray-50">
          {esAmazon ? (
            // BOTÓN DE ACCIÓN PARA AFILIADOS DE AMAZON
            <a 
              href={producto.link_afiliado!}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-amber-500 text-black hover:bg-amber-600 text-xs font-bold py-2.5 px-3 rounded-xl transition shadow-xs flex items-center justify-center gap-2 cursor-pointer select-none active:scale-95"
            >
              <ExternalLink className="w-4 h-4 stroke-2" />
              Ver en Amazon
            </a>
          ) : (
            // BOTÓN DE ACCIÓN PARA LA TIENDA LOCAL
            <Link 
              href={`/productos/${producto.slug}`}
              className="flex-1 bg-black text-white hover:bg-gray-900 text-xs font-bold py-2.5 px-3 rounded-xl transition shadow-xs flex items-center justify-center gap-2 cursor-pointer select-none active:scale-95"
            >
              <ChevronRight className="w-4 h-4 stroke-2" />
              Ver opciones
            </Link>
          )}

          {/* Botón Compartir */}
          <button 
            onClick={() => console.log("Compartir producto:", producto.id)}
            className="p-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-500 hover:text-black transition cursor-pointer flex items-center justify-center"
            title="Compartir"
          >
            <Share2 className="w-4 h-4 stroke-2" />
          </button>
        </div>
      </div>
    </article>
  );
}


