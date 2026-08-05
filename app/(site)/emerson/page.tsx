import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Marcas } from "@/components/emerson/Marcas";
import { ProductosDestacados } from "@/components/emerson/ProductosDestacados";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { StatementPanel } from "@/components/common/StatementPanel";
import { EmersonBadge } from "@/components/common/EmersonBadge";
import { emersonPagina } from "@/content/emerson-pagina";
import { conMarcaEmerson } from "@/lib/textEmphasis";
import { getDestacados } from "@/lib/cms/destacados";
import { createStaticClient } from "@/lib/supabase/static";

export const metadata: Metadata = {
  title: "EMERSON Automation Solutions",
  description:
    "SYRIUS Ingeniería SRL es representante de EMERSON Automation Solutions en Bahía Blanca y la zona: automatización, válvulas e instrumentación de clase mundial.",
  alternates: { canonical: "/emerson" },
  openGraph: {
    title: "EMERSON Automation Solutions · SYRIUS Ingeniería SRL",
    description:
      "Representantes de EMERSON en Bahía Blanca. Marcas Fisher, Rosemount, Micro Motion, Crosby, Bettis, Keystone, Anderson Greenwood y Biffi.",
    url: "/emerson",
  },
};

export default async function EmersonPage() {
  const destacados = await getDestacados(createStaticClient());

  return (
    <>
      <PageHeader
        title={emersonPagina.title}
        image="/images/emerson/emerson.jpg"
        imageAlt="Tecnología EMERSON Automation Solutions en plantas industriales"
        rightSlot={<EmersonBadge variant="white" size="lg" />}
      />

      <StatementPanel
        parrafos={[...emersonPagina.parrafos]}
        emphasisClassName="bg-gradient-to-r from-primary to-slate-600 bg-clip-text font-bold text-transparent"
      >
        <Button
          href={emersonPagina.ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
        >
          {conMarcaEmerson(emersonPagina.ctaLabel)}
          <Icon name="arrowRight" size={18} />
        </Button>
      </StatementPanel>

      <ProductosDestacados destacados={destacados} />

      <Marcas />

      <Reveal>
        <CTABand
          title={conMarcaEmerson(
            "¿Necesitás asesoramiento sobre un equipo EMERSON Automation Solutions?",
            true
          )}
          text="Contanos tu aplicación y te ayudamos a elegir la solución adecuada."
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
