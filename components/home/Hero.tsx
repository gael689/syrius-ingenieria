import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { hero } from "@/content/home";

/**
 * Hero del Inicio: institucional, con aire. Eyebrow + título display + bajada
 * + CTAs. Fondo con tinte navy muy sutil para dar profundidad sin recargar.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-bg">
      {/* Detalle de fondo discreto (tinte navy, sin efectos wow). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_-10%,var(--color-primary-50),transparent_70%)]"
      />
      <Container className="relative py-20 md:py-28">
        <div className="flex max-w-3xl flex-col gap-6">
          <Badge>Representantes oficiales de Emerson</Badge>
          <p className="text-eyebrow uppercase text-primary">{hero.eyebrow}</p>
          <h1 className="text-display font-bold text-text md:text-[3.4rem]">
            {hero.title}
          </h1>
          <p className="max-w-2xl text-body text-text-muted md:text-lg">
            {hero.bajada}
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Button href="/contacto" size="lg">
              Contactanos
            </Button>
            <Button href="/productos" size="lg" variant="secondary">
              Ver productos
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
