import { Hero } from "@/components/home/Hero";
import { ValueCards } from "@/components/home/ValueCards";
import { EmersonStrip } from "@/components/home/EmersonStrip";
import { SolutionsPreview } from "@/components/home/SolutionsPreview";
import { StockBanner } from "@/components/home/StockBanner";
import { LinkedInFeed } from "@/components/home/LinkedInFeed";
import { Reveal } from "@/components/common/Reveal";
import { WhatsAppFab } from "@/components/common/WhatsAppFab";

/**
 * Inicio (Fase 2). Ritmo alternado default / subtle / dark para que las
 * secciones respiren, con el mensaje de stock y la representación de Emerson.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <ValueCards />
      <Reveal>
        <EmersonStrip />
      </Reveal>
      <Reveal>
        <SolutionsPreview />
      </Reveal>
      <Reveal>
        <StockBanner />
      </Reveal>
      <LinkedInFeed />
      <WhatsAppFab />
    </>
  );
}
