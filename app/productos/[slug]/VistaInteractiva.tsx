"use client";

import { useState, useEffect } from "react";
import { ShoppingCart, CreditCard, Heart, Tag, Scale, Package } from "lucide-react";
import AddCartButton from "@/app/cart/_components/AddToCartButton";

interface ItemProducto {
  id: string;
  sku: string;
  talla: string;
  color_nombre: string;
  color_hex: string;
  cantidad_disponible: number;
  peso_gramos: number;
  dimensiones_empaque: string;
}

interface ProductoCompleto {
  id: string;
  titulo: string;
  descripcion: string;
  precio_original: number;
  precio_final: number;
  tiene_descuento: boolean;
  porcentaje_descuento?: number;
  imagenes: string[];
  link_afiliado?: string | null;
  items_producto: ItemProducto[];
}

export default function VistaInteractiva({ producto }: { producto: ProductoCompleto }) {
  const esAmazon = Boolean(producto.link_afiliado);
  const [isFavorito, setIsFavorito] = useState(false);

  // 1. Extracción de tallas únicas globales
  const tallasDisponibles = Array.from(
    new Set(producto.items_producto?.map((i) => i.talla) || [])
  ) as string[];

  // 2. Inicialización segura de los estados independientes de React
  const [tallaSel, setTallaSel] = useState<string>(tallasDisponibles[0] || "");
  const [colorSel, setColorSel] = useState<string>("");

  // 3. Filtro en cascada: Colores disponibles basados estrictamente en la talla seleccionada
  const coloresDisponiblesParaTalla = (producto.items_producto?.reduce((acc: any[], cur) => {
    if (cur.talla === tallaSel && !acc.find(i => i.hex === cur.color_hex)) {
      acc.push({ nombre: cur.color_nombre, hex: cur.color_hex });
    }
    return acc;
  }, []) || []) as { nombre: string; hex: string }[];

  // 4. Efecto de auto-limpieza: Si cambias de talla, selecciona el primer color de esa nueva talla
  useEffect(() => {
    if (coloresDisponiblesParaTalla.length > 0) {
      const sigueExistiendo = coloresDisponiblesParaTalla.some(c => c.hex === colorSel);
      if (!sigueExistiendo) {
        setColorSel(coloresDisponiblesParaTalla[0].hex);
      }
    } else {
      setColorSel("");
    }
  }, [tallaSel, coloresDisponiblesParaTalla, colorSel]);

  // 5. Buscador en tiempo real del artículo de inventario activo
  const itemActivo = producto.items_producto?.find(
    (i) => i.talla === tallaSel && i.color_hex === colorSel
  );

  const formatoCOP = (v: number) => 
    new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(v);
  
  const handleAddToCart = () => {
    if (!itemActivo) return;

    console.log("Agregar:", itemActivo.id);
  };
  
  return (
    <main className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      
      {/* SECCIÓN IZQUIERDA: FOTO E INTERACTIVIDAD DE FAVORITOS */}
      <div className="relative group">
        <img 
          src={producto.imagenes?.[0] || "https://placeholder.com"} 
          alt={producto.titulo} 
          className="rounded-2xl w-full aspect-[4/5] object-cover shadow-md" 
        />
        <button 
          onClick={() => setIsFavorito(!isFavorito)}
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-xs p-3 rounded-full shadow-lg hover:bg-white transition active:scale-90 cursor-pointer"
        >
          <Heart className={`w-5 h-5 transition-colors ${isFavorito ? "text-red-500 fill-red-500" : "text-gray-600"}`} />
        </button>
      </div>

      {/* SECCIÓN DERECHA: LOGÍSTICA DE COMPRA */}
      <div className="flex flex-col justify-between">
        <div>
          <h2 className="text-3xl font-bold text-blue-600 mb-2">{producto.titulo}</h2>
          <p className="text-gray-600 mb-6 text-sm leading-relaxed">{producto.descripcion}</p>
          
          {/* VISUALIZACIÓN DINÁMICA DE PRECIOS Y DESCUENTOS */}
          <div className="mb-6 flex flex-col gap-1">
            {producto.tiene_descuento ? (
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-3xl font-black text-red-600">{formatoCOP(producto.precio_final)}</span>
                <span className="text-sm text-gray-400 line-through font-medium mt-1">{formatoCOP(producto.precio_original)}</span>
                {producto.porcentaje_descuento && (
                  <span className="bg-red-600 text-white text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-md">
                    -{producto.porcentaje_descuento}% OFF
                  </span>
                )}
              </div>
            ) : (
              <p className="text-2xl font-black text-black">{formatoCOP(producto.precio_original)}</p>
            )}
          </div>

          {/* CUADRO TÉCNICO EN TIEMPO REAL */}
          {!esAmazon && itemActivo && (
            <div className="grid grid-cols-3 gap-4 bg-gray-50 p-4 rounded-xl mb-6 text-xs border border-gray-100">
              <div>
                <span className="block text-gray-400 font-medium mb-1">SKU Activo:</span>
                <span className="font-mono font-bold text-gray-800 uppercase tracking-tight">{itemActivo.sku}</span>
              </div>
              <div>
                <span className="block text-gray-400 font-medium mb-1">Peso:</span>
                <span className="font-bold text-gray-800 flex items-center gap-1"><Scale className="w-3 h-3" /> {itemActivo.peso_gramos}g</span>
              </div>
              <div>
                <span className="block text-gray-400 font-medium mb-1">Stock Bodega:</span>
                <span className={`font-bold ${itemActivo.cantidad_disponible > 0 ? "text-green-600" : "text-red-500"}`}>
                  {itemActivo.cantidad_disponible > 0 ? `${itemActivo.cantidad_disponible} unds` : "Agotado"}
                </span>
              </div>
            </div>
          )}
          {/* INTERFAZ CONDICIONAL SEGÚN EL TIPO DE PROVEEDOR (LOCAL O AMAZON) */}
          {!esAmazon ? (
            <>
              {/* SELECTOR DE TALLAS DINÁMICO */}
              <div className="mb-5">
                <label className="text-sm font-bold block mb-2 text-gray-800">Selecciona tu Talla:</label>
                <div className="flex gap-2">
                  {tallasDisponibles.map((t) => (
                    <button 
                      key={t} 
                      onClick={() => setTallaSel(t)} 
                      className={`border px-4 py-2 text-xs font-black rounded-lg cursor-pointer transition active:scale-95 ${
                        tallaSel === t ? "bg-black text-white border-black" : "bg-white text-gray-700 hover:border-gray-400"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* SELECTOR DE COLORES FILTRADO EN CASCADA */}
              <div className="mb-6">
                <label className="text-sm font-bold block mb-2 text-gray-800">
                  Colores Disponibles: <span className="font-normal text-gray-400 text-xs ml-1">
                    {coloresDisponiblesParaTalla.find(c => c.hex === colorSel)?.nombre}
                  </span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {coloresDisponiblesParaTalla.map((c) => (
                    <button 
                      key={c.hex} 
                      onClick={() => setColorSel(c.hex)} 
                      style={{ backgroundColor: c.hex }} 
                      className={`w-8 h-8 rounded-full border-2 cursor-pointer transition-all active:scale-90 flex items-center justify-center ${
                        colorSel === c.hex ? "border-blue-600 ring-2 ring-blue-100 ring-offset-2 scale-110" : "border-gray-200 hover:scale-105"
                      }`} 
                      title={c.nombre}
                    />
                  ))}
                </div>
              </div>

              {/* GRUPO DE DOBLE BOTONERA EXPRÉS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                <AddCartButton
                  disabled={!itemActivo || itemActivo.cantidad_disponible === 0}
                  onAddToCart={handleAddToCart}
                />
                <button 
                  disabled={!itemActivo || itemActivo.cantidad_disponible === 0} 
                  className="bg-blue-600 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer transition hover:bg-blue-700 shadow-sm active:scale-95 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed"
                >
                  <CreditCard className="w-4 h-4" /> Comprar Ahora
                </button>
              </div>

              {/* PANEL INFERIOR COMPACTO DE COMPROBACIÓN DE TODOS LOS SKUS */}
              <div className="border-t border-gray-100 pt-6">
                <h3 className="text-xs uppercase tracking-wider font-extrabold text-gray-400 mb-3 flex items-center gap-1">
                  <Package className="w-3.5 h-3.5" /> Ficha de Variantes Disponibles en Bodega
                </h3>
                <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto pr-1">
                  {producto.items_producto?.map((item: any) => (
                    <div 
                      key={item.sku} 
                      className={`flex items-center justify-between p-2.5 rounded-lg border text-xs transition ${
                        item.sku === itemActivo?.sku ? "bg-blue-50/40 border-blue-200" : "bg-white border-gray-100"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full border border-gray-200 shrink-0" style={{ backgroundColor: item.color_hex }} />
                        <span className="font-mono font-bold text-gray-700 uppercase tracking-tight">{item.sku}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-500 font-medium">
                        <span>Talla: <strong className="text-gray-900">{item.talla}</strong></span>
                        <span>HEX: <strong className="text-gray-700 uppercase font-mono">{item.color_hex}</strong></span>
                        <span>Stock: <strong className={item.cantidad_disponible > 0 ? "text-green-600" : "text-red-500"}>{item.cantidad_disponible}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* PASARELA REDIRECCIONADA PARA ENLACES DE AMAZON */
            <div className="mt-4 bg-amber-50 p-6 rounded-2xl border border-amber-100">
              <a 
                href={producto.link_afiliado!} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-amber-500 text-black py-4 rounded-xl font-black text-center block shadow-md transition hover:bg-amber-600 active:scale-95 cursor-pointer text-sm"
              >
                Comprar en Amazon
              </a>
              <p className="text-center text-[10px] text-amber-700 mt-3 font-semibold">
                Serás redirigido de forma externa para finalizar tu pago de forma segura en Amazon.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

