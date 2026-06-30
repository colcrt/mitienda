import { serverClients } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Destacados from "@/components/Destacados";
import VistaInteractiva from "./VistaInteractiva"; // Componente que crearemos abajo

export default async function DetallePagina({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await serverClients();

  // Consulta relacional única: Trae producto e items_producto juntos
  const { data: producto, error } = await supabase
    .from("productos")
    .select("*, items_producto(*)")
    .eq("slug", slug)
    .eq("estado_visibilidad", "activo")
    .eq("estado_aprobacion", "aprobado")
    .single();

  if (error || !producto) notFound();

  // Consulta paralela rápida para el carrusel de recomendados inferior
  const { data: destacados } = await supabase
    .from("productos")
    .select("*")
    .eq("estado_visibilidad", "activo")
    .eq("estado_aprobacion", "aprobado")
    .limit(12);

  return (
    <>
      <VistaInteractiva producto={producto} />
      <Destacados productos={destacados || []} />
    </>
  );
}
