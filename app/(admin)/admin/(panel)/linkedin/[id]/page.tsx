import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { LinkedInFormulario } from "@/components/admin/linkedin/LinkedInFormulario";
import { getLinkedInPostPorId } from "@/lib/cms/linkedin";
import { actualizarLinkedIn } from "@/lib/cms/mutations/linkedin";

export const metadata: Metadata = { title: "Editar publicación" };

export default async function EditarLinkedInPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getLinkedInPostPorId(id);

  if (!post) notFound();

  return (
    <div>
      <EncabezadoPantalla
        titulo="Editar publicación"
        explicacion="Los cambios se ven al final de la página de Inicio apenas los guardás."
        verEnElSitioHref="/#novedades-en-linkedin"
      />
      <LinkedInFormulario post={post} accion={actualizarLinkedIn.bind(null, id)} />
    </div>
  );
}
