import { Hero } from "@/components/home/Hero";
import { ValueCards } from "@/components/home/ValueCards";
import { EmersonStrip } from "@/components/home/EmersonStrip";
import { SolutionsPreview } from "@/components/home/SolutionsPreview";
import { StockBanner } from "@/components/home/StockBanner";
import { LinkedInFeed } from "@/components/home/LinkedInFeed";
import { Reveal } from "@/components/common/Reveal";
import { MarcasCarousel } from "@/components/common/MarcasCarousel";
import { getLinkedInPosts } from "@/lib/cms/linkedin";
import { createStaticClient } from "@/lib/supabase/static";

/**
 * Inicio (Fase 2). Ritmo alternado default / subtle / dark para que las
 * secciones respiren, con el mensaje de stock y la representación de Emerson.
 *
 * Solo el Hero (lo único realmente visible sin scrollear al cargar) anima
 * al montar (`mode="mount"`). Todo el resto —incluida ValueCards, que ya
 * está debajo del fold— anima recién al entrar en el viewport: tiene que
 * animar justo cuando el usuario llega a leerla, no antes.
 */
export default async function Home() {
  const posts = await getLinkedInPosts(createStaticClient());

  return (
    <>
      <Reveal mode="mount">
        <Hero />
      </Reveal>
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
        <StockBanner />
      </Reveal>
      <MarcasCarousel />
      <Reveal>
        <LinkedInFeed posts={posts} />
      </Reveal>
    </>
  );
}
