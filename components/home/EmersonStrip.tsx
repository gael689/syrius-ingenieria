import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { EmersonBadge } from "@/components/common/EmersonBadge";
import { conMarcaEmerson } from "@/lib/textEmphasis";

/**
 * Franja navy a lo ancho: representación oficial de Emerson + CTA a /emerson.
 * Usa `Section` (variant dark) para compartir el mismo ritmo vertical que el
 * resto de las franjas del Inicio.
 */
export function EmersonStrip() {
  return (
    <Section variant="dark">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="text-h2 font-semibold text-text-invert md:text-display">
            {conMarcaEmerson("Representantes oficiales de Emerson Automation Solutions", true)}
          </h2>
          <p className="text-body text-slate-300">
            Acercamos a la industria de la región tecnología de clase mundial en
            automatización, válvulas e instrumentación, con asesoramiento y
            soporte técnico local.
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-4">
          <EmersonBadge variant="white" />
          <Button href="/emerson" size="lg" variant="inverse">
            Conocé Emerson
          </Button>
        </div>
      </div>
    </Section>
  );
}
