import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { CategoriaFormulario } from "@/components/admin/productos/CategoriaFormulario";
import {
  getCategoriaPorId,
  getOpcionesDePadre,
  getCtaEfectivo,
  CTA_POR_DEFECTO,
} from "@/lib/cms/categorias";
import { actualizarCategoria } from "@/lib/cms/mutations/categorias";

export const metadata: Metadata = { title: "Editar categoría" };

export default async function EditarCategoriaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const categoria = await getCategoriaPorId(id);

  if (!categoria) notFound();

  const [opcionesPadre, padreCategoria] = await Promise.all([
    getOpcionesDePadre(id),
    categoria.parent_id ? getCategoriaPorId(categoria.parent_id) : Promise.resolve(null),
  ]);
  const ctaHeredado = padreCategoria ? await getCtaEfectivo(padreCategoria) : CTA_POR_DEFECTO;

  return (
    <div>
      <EncabezadoPantalla
        titulo={`Editar "${categoria.nombre}"`}
        explicacion="Los cambios se ven en /productos apenas los guardás."
        verEnElSitioHref={`/productos/${categoria.ruta}`}
      />
      <CategoriaFormulario
        categoria={categoria}
        opcionesPadre={opcionesPadre}
        ctaHeredado={ctaHeredado}
        accion={actualizarCategoria.bind(null, id)}
      />
    </div>
  );
}
