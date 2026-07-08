import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { hero } from "@/content/home";

/**
 * Hero del Inicio: foto de planta industrial a página completa con degradado
 * navy oscuro→transparente detrás del texto (eyebrow + título + bajada + CTAs).
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0">
        <Image
          src="/images/home/hero.jpg"
          alt="Planta industrial con instrumentación de control de procesos"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-900/80 to-primary-900/40"
        />
      </div>

      <Container className="relative py-24 md:py-32">
        <div className="animate-fade-in-up flex max-w-3xl flex-col gap-6">
          <Badge tone="invert">Representantes oficiales de Emerson</Badge>
          <p className="text-eyebrow uppercase text-slate-300">{hero.eyebrow}</p>
          <h1 className="text-display font-bold text-text-invert md:text-[3.4rem]">
            {hero.title}
          </h1>
          <p className="max-w-2xl text-body text-slate-200 md:text-lg">
            {hero.bajada}
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Button href="/contacto" size="lg">
              Contactanos
            </Button>
            <Button href="/productos" size="lg" variant="inverse">
              Ver productos
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
