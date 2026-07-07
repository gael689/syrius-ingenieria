import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { valores, valoresIntro } from "@/content/home";

/**
 * Bloques de valor del Inicio: intro + foto de apoyo, y 4 tarjetas cortas
 * (ícono + título + 1 línea) debajo. Incluye el mensaje de stock disponible
 * (docs/01).
 */
export function ValueCards() {
  return (
    <Section variant="subtle">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <SectionHeading
          eyebrow="Por qué Syrius"
          title="Respaldo técnico de punta a punta"
          subtitle={valoresIntro}
        />
        <div className="relative aspect-video w-full overflow-hidden rounded-lg">
          <Image
            src="/images/home/value-support.jpg"
            alt="Ingeniero recorriendo una planta industrial"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent"
          />
        </div>
      </div>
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
