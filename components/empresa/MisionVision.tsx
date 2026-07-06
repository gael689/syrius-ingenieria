import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/Icon";
import { empresaPagina } from "@/content/empresa-pagina";

function Bloque({
  icon,
  label,
  texto,
}: {
  icon: IconName;
  label: string;
  texto: string;
}) {
  return (
    <Card className="flex flex-col gap-4">
      <span className="grid h-11 w-11 place-items-center rounded-md bg-primary-50 text-primary">
        <Icon name={icon} size={22} />
      </span>
      <p className="text-eyebrow uppercase text-primary">{label}</p>
      <p className="text-body text-text-muted">{texto}</p>
    </Card>
  );
}

/**
 * Misión y Visión, en dos bloques lado a lado (docs/04).
 */
export function MisionVision() {
  return (
    <Section variant="subtle">
      <div className="grid gap-6 md:grid-cols-2">
        <Bloque icon="target" label="Misión" texto={empresaPagina.mision} />
        <Bloque icon="eye" label="Visión" texto={empresaPagina.vision} />
      </div>
    </Section>
  );
}
