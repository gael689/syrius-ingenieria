import { Hero } from "@/components/home/Hero";
import { ValueCards } from "@/components/home/ValueCards";
import { EmersonStrip } from "@/components/home/EmersonStrip";
import { SolutionsPreview } from "@/components/home/SolutionsPreview";
import { SectorsStrip } from "@/components/home/SectorsStrip";
import { ClosingCTA } from "@/components/home/ClosingCTA";

/**
 * Inicio (Fase 2). Ritmo alternado default / subtle / dark para que las
 * secciones respiren, con el mensaje de stock y la representación de Emerson.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <ValueCards />
      <EmersonStrip />
      <SolutionsPreview />
      <SectorsStrip />
      <ClosingCTA />
    </>
  );
}
