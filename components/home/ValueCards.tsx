import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/common/Reveal";
import { valores, valoresIntro } from "@/content/home";

/**
 * Bloques de valor del Inicio: intro + foto de apoyo, y 4 tarjetas cortas
 * (ícono + título + 1 línea) debajo, en 2×2. Incluye el mensaje de stock
 * disponible (docs/01).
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
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6">
        {valores.map((v, i) => (
          <Reveal key={v.titulo} delayMs={i * 60}>
            <div className="flex h-full flex-col gap-2.5 border border-border bg-surface p-4 sm:gap-3 sm:p-6">
              <Icon name={v.icon} size={20} className="shrink-0 text-primary" />
              <h3 className="text-small font-semibold sm:text-h3">{v.titulo}</h3>
              <p className="text-small text-text-muted">{v.texto}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
