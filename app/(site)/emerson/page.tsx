import type { Metadata } from "next";
import { metadataPagina } from "@/lib/seo/metadata";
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

export const metadata: Metadata = metadataPagina({
  titulo: "Representante de EMERSON en Bahía Blanca, Argentina",
  descripcion:
    "Representantes de EMERSON Automation Solutions en Bahía Blanca, Argentina: Fisher, Rosemount, Micro Motion, Crosby, Bettis, Keystone y más. Asesoramiento, venta y servicio técnico local.",
  ruta: "/emerson",
  imagen: "/images/emerson/emerson.jpg",
});

export default async function EmersonPage() {
  const destacados = await getDestacados(createStaticClient());

  return (
    <>
      <PageHeader
        title={emersonPagina.title}
        lead={emersonPagina.lead}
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
