import type { Metadata } from "next";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { BotonAdmin } from "@/components/admin/BotonAdmin";
import { Mensaje } from "@/components/admin/Mensaje";
import { ArbolCategorias } from "@/components/admin/productos/ArbolCategorias";
import { getArbol } from "@/lib/cms/categorias";

export const metadata: Metadata = { title: "Productos" };

export default async function AdminProductosPage({
  searchParams,
}: {
  searchParams: Promise<{ exito?: string }>;
}) {
  const { exito } = await searchParams;
  const arbol = await getArbol();

  return (
    <div>
      <EncabezadoPantalla
        titulo="Productos"
        explicacion="Este es el árbol completo de /productos. Cada categoría que agregás aparece sola en el menú de arriba, en el lugar donde la ubiques."
        verEnElSitioHref="/productos"
        acciones={<BotonAdmin href="/admin/productos/nuevo">Nueva categoría de primer nivel</BotonAdmin>}
      />

      <Mensaje tipo={exito} cerrarHref="/admin/productos" />

      {arbol.length === 0 ? (
        <div className="rounded-lg border-2 border-dashed border-border bg-surface p-10 text-center">
          <p className="text-2xl font-semibold text-text">Todavía no cargaste ninguna categoría</p>
          <p className="mx-auto mt-2 max-w-md text-lg text-text-muted">
            Empezá por una categoría de primer nivel (ej. &quot;Válvulas&quot;), y después agregale
            subcategorías o páginas de producto adentro.
          </p>
          <div className="mt-6">
            <BotonAdmin href="/admin/productos/nuevo">Crear la primera</BotonAdmin>
          </div>
        </div>
      ) : (
        <ArbolCategorias nodos={arbol} />
      )}
    </div>
  );
}
