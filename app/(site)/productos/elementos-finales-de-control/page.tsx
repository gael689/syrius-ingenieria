import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaGrid } from "@/components/products/CategoriaGrid";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { elementosFinalesControlCategorias } from "@/content/productos";

const overview = {
  title: "Elementos finales de control",
  lead: "Válvulas, actuadores, reguladores e instrumentación EMERSON para operar y proteger el proceso industrial.",
  image: "/images/productos/valvulas-control.jpg",
} as const;

export const metadata: Metadata = {
  title: "Elementos finales de control",
  description:
    "Válvulas, actuadores, reguladores e instrumentación EMERSON Automation Solutions para operar y proteger el proceso industrial.",
};

export default function ElementosFinalesControlPage() {
  return (
    <>
      <PageHeader
        title={overview.title}
        lead={overview.lead}
        image={overview.image}
        imageAlt="Elementos finales de control EMERSON Automation Solutions"
      />

      <CategoriaGrid categorias={elementosFinalesControlCategorias} columns={2} />

      <Reveal>
        <CTABand
          title="¿No encontrás lo que necesitás?"
          text="Contanos tu aplicación y te ayudamos a encontrar el producto EMERSON adecuado."
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
