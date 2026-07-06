import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

/**
 * Franja navy a lo ancho: representación oficial de Emerson + CTA a /emerson.
 */
export function EmersonStrip() {
  return (
    <section className="bg-primary-900 text-text-invert">
      <Container className="flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-eyebrow uppercase text-slate-300">
            Nuestra representación
          </p>
          <h2 className="text-h2 font-semibold text-text-invert md:text-h1">
            Representantes oficiales de Emerson
          </h2>
          <p className="text-body text-slate-300">
            Acercamos a la industria de la región tecnología de clase mundial en
            automatización, válvulas e instrumentación, con asesoramiento y
            soporte técnico local.
          </p>
        </div>
        <div className="shrink-0">
          <Button
            href="/emerson"
            size="lg"
            className="bg-white text-primary hover:bg-slate-300"
          >
            Conocé Emerson
          </Button>
        </div>
      </Container>
    </section>
  );
}
