import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatementPanel } from "@/components/common/StatementPanel";
import { AboutStats } from "@/components/empresa/AboutStats";
import { MisionVision } from "@/components/empresa/MisionVision";
import { MarcasCarousel } from "@/components/common/MarcasCarousel";
import { empresaPagina } from "@/content/empresa-pagina";

export const metadata: Metadata = {
  title: "Empresa",
  description:
    "SYRIUS Ingeniería SRL: automatización industrial, válvulas de control e instrumentación. Misión, visión y valores.",
};

export default function EmpresaPage() {
  return (
    <>
      <PageHeader
        title={empresaPagina.title}
        lead={empresaPagina.lead}
        image="/images/empresa/intro.jpg"
        imageAlt="Equipo de ingeniería trabajando en planta industrial"
      />

      <StatementPanel parrafos={[...empresaPagina.parrafos]} />

      <AboutStats />

      <MisionVision />

      <MarcasCarousel />
    </>
  );
}
