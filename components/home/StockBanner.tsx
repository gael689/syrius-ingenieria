import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { conEnfasis } from "@/lib/textEmphasis";
import { stock } from "@/content/home";

/**
 * Franja "stock disponible" (docs/01): la única del Inicio con este acento
 * de color, para que se distinga sin recurrir a un eyebrow o chip de
 * estado. El verde comunica disponibilidad por sí solo.
 */
export function StockBanner() {
  return (
    <section className="border-y border-border bg-success-50">
      <Container className="flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between md:py-20">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="text-h2 font-bold text-text md:text-h1">
            {stock.titulo}
          </h2>
          <p className="text-body text-text-muted">
            {conEnfasis(stock.texto, "font-semibold text-success")}
          </p>
        </div>
        <div className="shrink-0">
          <Button href={stock.ctaHref} size="lg">
            {stock.ctaLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}
