import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { valores, valoresIntro } from "@/content/home";

/**
 * Bloques de valor del Inicio: 4 tarjetas cortas (ícono + título + 1 línea).
 * Incluye el mensaje de stock disponible (docs/01).
 */
export function ValueCards() {
  return (
    <Section variant="subtle">
      <SectionHeading
        eyebrow="Por qué Syrius"
        title="Respaldo técnico de punta a punta"
        subtitle={valoresIntro}
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {valores.map((v) => (
          <Card key={v.titulo} interactive className="flex flex-col gap-4">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-primary-50 text-primary">
              <Icon name={v.icon} size={22} />
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-h3 font-semibold">{v.titulo}</h3>
              <p className="text-small text-text-muted">{v.texto}</p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
