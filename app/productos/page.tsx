import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaGrid } from "@/components/products/CategoriaGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { productosOverview, categoriasProductos } from "@/content/productos";

export const metadata: Metadata = {
  title: "Productos",
  description:
    "Catálogo de productos Emerson: válvulas, automatización e instrumentos de medición para la industria.",
};

export default function ProductosPage() {
  return (
    <>
      <PageHeader
        eyebrow={productosOverview.eyebrow}
        title={productosOverview.title}
        lead={productosOverview.lead}
        image="/images/productos/productos.jpg"
        imageAlt="Catálogo de productos Emerson"
      />

      <CategoriaGrid categorias={categoriasProductos} />

      <Reveal>
        <CTABand
          title="¿No encontrás lo que necesitás?"
          text="Contanos tu aplicación y te ayudamos a encontrar el producto Emerson adecuado."
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
