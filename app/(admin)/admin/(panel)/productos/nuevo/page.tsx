import type { Metadata } from "next";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { CategoriaFormulario } from "@/components/admin/productos/CategoriaFormulario";
import { getOpcionesDePadre, getCtaEfectivo, getCategoriaPorId, CTA_POR_DEFECTO } from "@/lib/cms/categorias";
import { crearCategoria } from "@/lib/cms/mutations/categorias";

export const metadata: Metadata = { title: "Nueva categoría" };

export default async function NuevaCategoriaPage({
  searchParams,
}: {
  searchParams: Promise<{ padre?: string }>;
}) {
  const { padre } = await searchParams;

  const [opcionesPadre, padreCategoria] = await Promise.all([
    getOpcionesDePadre(),
    padre ? getCategoriaPorId(padre) : Promise.resolve(null),
  ]);

  const ctaHeredado = padreCategoria ? await getCtaEfectivo(padreCategoria) : CTA_POR_DEFECTO;

  return (
    <div>
      <EncabezadoPantalla
        titulo={padreCategoria ? `Nueva categoría dentro de "${padreCategoria.nombre}"` : "Nueva categoría de primer nivel"}
        explicacion="Se crea oculta. Revisá la vista previa de abajo y publicala desde el árbol de Productos cuando esté lista."
      />
      <CategoriaFormulario
        opcionesPadre={opcionesPadre}
        padrePreseleccionado={padre}
        ctaHeredado={ctaHeredado}
        accion={crearCategoria}
      />
    </div>
  );
}
