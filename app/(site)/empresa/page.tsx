import type { Metadata } from "next";
import { metadataPagina } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { QuienesSomos } from "@/components/empresa/QuienesSomos";
import { BrochureBand } from "@/components/empresa/BrochureBand";
import { AboutStats } from "@/components/empresa/AboutStats";
import { MisionVision } from "@/components/empresa/MisionVision";
import { Sostenibilidad } from "@/components/empresa/Sostenibilidad";
import { Clientes } from "@/components/empresa/Clientes";
import { MarcasCarousel } from "@/components/common/MarcasCarousel";
import { empresaPagina } from "@/content/empresa-pagina";
import { getClientes } from "@/lib/cms/clientes";
import { createStaticClient } from "@/lib/supabase/static";

export const metadata: Metadata = metadataPagina({
  titulo: "Empresa",
  descripcion:
    "Equipo de ingenieros y técnicos especializados en automatización, válvulas e instrumentación industrial en Bahía Blanca desde 2002.",
  ruta: "/empresa",
  imagen: "/images/home/hero-oficina.jpg",
});

export default async function EmpresaPage() {
  const clientes = await getClientes(createStaticClient());

  return (
    <>
      <PageHeader
        title={empresaPagina.title}
        lead={empresaPagina.lead}
        image="/images/empresa/camioneta-portada.jpg"
        imageAlt="Camioneta de servicio de SYRIUS Ingeniería SRL"
        // La camioneta está corrida a la derecha del archivo. En desktop la
        // franja es casi tan apaisada como la foto y esto no cambia nada, pero
        // en mobile `object-cover` recorta a lo ancho: sin reencuadrar, el
        // centro caería sobre el fondo navy y no sobre la camioneta.
        imagePosition="object-[69%_50%]"
      />

      <QuienesSomos />

      <BrochureBand />

      <AboutStats />

      <MisionVision />

      <Sostenibilidad />

      <Clientes clientes={clientes} />

      <MarcasCarousel />
    </>
  );
}
