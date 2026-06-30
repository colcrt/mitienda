-- 1. LIMPIEZA DE TABLAS ANTERIORES PARA EVITAR ENLACES ROTOS
DROP TABLE IF EXISTS usuarios_favoritos CASCADE;
DROP TABLE IF EXISTS productos CASCADE;
DROP TABLE IF EXISTS vendedores CASCADE;

-- 2. CREACIÓN CORRECTA DE LA TABLA VENDEDORES
CREATE TABLE vendedores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY, -- Identificador único de la TIENDA
  perfil_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL, -- Identificador del USUARIO (Toma de profiles)
  
  -- Información Legal y Comercial
  nombre_tienda TEXT NOT NULL,
  siglas VARCHAR(10) NOT NULL UNIQUE, -- Las 3 siglas o más para el SKU
  nit_identificacion TEXT NOT NULL UNIQUE, -- NIT o documento de identidad fiscal
  
  -- Contacto Judicial y Comercial
  correo_contacto TEXT NOT NULL,
  movil_contacto VARCHAR(20) NOT NULL,
  whatsapp VARCHAR(20),
  direccion_fisica TEXT NOT NULL,
  
  -- Configuración del Marketplace
  porcentaje_comision NUMERIC DEFAULT 10.0 NOT NULL,
  fecha_creacion TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. CREACIÓN DE LA TABLA PRODUCTOS APUNTANDO AL ID DE LA TIENDA
CREATE TABLE productos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  vendedor_id UUID REFERENCES vendedores(id) ON DELETE CASCADE NOT NULL, -- Ahora se conecta al ID de la tienda, no del usuario
  
  titulo TEXT NOT NULL,
  descripcion TEXT,
  categoria TEXT NOT NULL,
  imagenes TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
  
  -- Logística y Volumen
  peso_gramos INTEGER NOT NULL,
  dimensiones_empaque TEXT NOT NULL,
  
  -- WMS / Inventario
  sku TEXT NOT NULL UNIQUE,
  talla VARCHAR(10) NOT NULL,
  color_nombre TEXT NOT NULL,
  color_hex VARCHAR(7) NOT NULL,
  cantidad_disponible INTEGER DEFAULT 0 NOT NULL,
  ubicacion_almacen TEXT,
  
  -- Finanzas Optimizadas
  precio_original NUMERIC NOT NULL,
  porcentaje_descuento INTEGER DEFAULT 0 NOT NULL,
  tiene_descuento BOOLEAN DEFAULT false NOT NULL,
  precio_final NUMERIC NOT NULL,
  
  total_likes INTEGER DEFAULT 0 NOT NULL,
  
  -- Moderación
  estado_visibilidad TEXT DEFAULT 'activo'::text NOT NULL,
  estado_aprobacion TEXT DEFAULT 'pendiente'::text NOT NULL,
  es_destacado BOOLEAN DEFAULT false NOT NULL,
  
  fecha_creacion TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  ultima_actualizacion TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. RECREACIÓN DE LA TABLA INTERMEDIA DE FAVORITOS
CREATE TABLE usuarios_favoritos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  usuario_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  producto_id UUID REFERENCES productos(id) ON DELETE CASCADE NOT NULL,
  fecha_guardado TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  CONSTRAINT usuario_producto_favorito_unico UNIQUE (usuario_id, producto_id)
);

-- 5. RECREACIÓN DEL TRIGGER AUTOMÁTICO DE LIKES
CREATE OR REPLACE FUNCTION gestionar_total_likes()
RETURNS TRIGGER AS $$
BEGIN
  IF (TG_OP = 'INSERT') THEN
    UPDATE productos SET total_likes = total_likes + 1 WHERE id = NEW.producto_id;
    RETURN NEW;
  ELSIF (TG_OP = 'DELETE') THEN
    UPDATE productos SET total_likes = total_likes - 1 WHERE id = OLD.producto_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_actualizar_total_likes
AFTER INSERT OR DELETE ON usuarios_favoritos
FOR EACH ROW EXECUTE FUNCTION gestionar_total_likes();
