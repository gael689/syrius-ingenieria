import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaGrid } from "@/components/products/CategoriaGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { productosOverview, categoriasProductos } from "@/content/productos";
import { conMarcaEmerson } from "@/lib/textEmphasis";

export const metadata: Metadata = {
  title: "Productos",
  description:
    "Catálogo de productos EMERSON Automation Solutions: elementos finales de control e instrumentos de medición para la industria.",
};

export default function ProductosPage() {
  return (
    <>
      <PageHeader
        title={productosOverview.title}
        lead={productosOverview.lead}
        image="/images/productos/productos.jpg"
        imageAlt="Catálogo de productos EMERSON Automation Solutions"
      />

      <CategoriaGrid categorias={categoriasProductos} />

      <Reveal>
        <CTABand
          title="¿No encontrás lo que necesitás?"
          text={conMarcaEmerson(
            "Contanos tu aplicación y te ayudamos a encontrar el producto EMERSON Automation Solutions adecuado.",
            true
          )}
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
