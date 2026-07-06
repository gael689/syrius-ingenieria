import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { compromiso } from "@/content/home";

/**
 * CTA de cierre del Inicio: compromiso de Syrius + llamada a contacto.
 */
export function ClosingCTA() {
  return (
    <section className="bg-primary text-text-invert">
      <Container className="flex flex-col items-start gap-6 py-16 md:items-center md:py-20 md:text-center">
        <h2 className="max-w-3xl text-h2 font-semibold text-text-invert md:text-h1">
          Hablemos de tu próximo proyecto
        </h2>
        <p className="max-w-2xl text-body text-slate-300">{compromiso}</p>
        <Button
          href="/contacto"
          size="lg"
          className="bg-white text-primary hover:bg-slate-300"
        >
          Contactanos
        </Button>
      </Container>
    </section>
  );
}
