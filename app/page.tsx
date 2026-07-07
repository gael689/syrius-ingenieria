import { Hero } from "@/components/home/Hero";
import { ValueCards } from "@/components/home/ValueCards";
import { EmersonStrip } from "@/components/home/EmersonStrip";
import { SolutionsPreview } from "@/components/home/SolutionsPreview";
import { SectorsStrip } from "@/components/home/SectorsStrip";
import { ClosingCTA } from "@/components/home/ClosingCTA";
import { Reveal } from "@/components/common/Reveal";

/**
 * Inicio (Fase 2). Ritmo alternado default / subtle / dark para que las
 * secciones respiren, con el mensaje de stock y la representación de Emerson.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Reveal>
        <ValueCards />
      </Reveal>
      <Reveal>
        <EmersonStrip />
      </Reveal>
      <Reveal>
        <SolutionsPreview />
      </Reveal>
      <Reveal>
        <SectorsStrip />
      </Reveal>
      <Reveal>
        <ClosingCTA />
      </Reveal>
    </>
  );
}
