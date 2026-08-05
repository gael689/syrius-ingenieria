import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { ServicioFormulario } from "@/components/admin/servicios/ServicioFormulario";
import { getServicioPorId } from "@/lib/cms/servicios";
import { actualizarServicio } from "@/lib/cms/mutations/servicios";

export const metadata: Metadata = { title: "Editar servicio" };

export default async function EditarServicioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const servicio = await getServicioPorId(id);

  if (!servicio) notFound();

  return (
    <div>
      <EncabezadoPantalla
        titulo={`Editar "${servicio.titulo}"`}
        explicacion='Estos cambios se ven en la sección correspondiente de la página Servicios apenas los guardás.'
        verEnElSitioHref={`/servicios#${servicio.slug}`}
      />
      <ServicioFormulario servicio={servicio} accion={actualizarServicio.bind(null, id)} />
    </div>
  );
}
