import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { serviciosCards } from "@/content/servicios-pagina";

/**
 * Índice de salto rápido de Servicios: 3 tarjetas que llevan a cada sección
 * de la misma página por ancla (docs/06).
 */
export function ServiciosGrid() {
  return (
    <Section variant="subtle">
      <div className="grid gap-6 md:grid-cols-3">
        {serviciosCards.map((s) => (
          <Card
            key={s.slug}
            as={Link}
            href={s.href}
            interactive
            className="flex flex-col gap-4"
          >
            <span className="grid h-11 w-11 place-items-center rounded-md bg-primary-50 text-primary">
              <Icon name={s.icon} size={22} />
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-h3 font-semibold">{s.titulo}</h3>
              <p className="text-small text-text-muted">{s.resumen}</p>
            </div>
            <span className="mt-auto inline-flex items-center gap-2 text-small font-medium text-primary">
              Ir a la sección
              <Icon name="arrowRight" size={16} />
            </span>
          </Card>
        ))}
      </div>
    </Section>
  );
}
