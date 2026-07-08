import { Section } from "@/components/layout/Section";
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
    <div className="flex flex-col gap-4 bg-primary/85 p-8 text-text-invert md:p-10">
      <div className="flex items-center gap-3">
        <Icon name={icon} size={26} className="shrink-0 text-slate-300" />
        <p className="text-h2 font-bold uppercase tracking-wide text-text-invert md:text-h1">
          {label}
        </p>
      </div>
      <p className="text-body text-slate-200 md:text-lg">{texto}</p>
    </div>
  );
}

/**
 * Misión y Visión, en dos bloques navy lado a lado (docs/04) — semitransparentes
 * (no un azul plano) y con el título grande como elemento dominante.
 */
export function MisionVision() {
  return (
    <Section>
      <div className="grid gap-6 md:grid-cols-2">
        <Bloque icon="target" label="Misión" texto={empresaPagina.mision} />
        <Bloque icon="eye" label="Visión" texto={empresaPagina.vision} />
      </div>
    </Section>
  );
}
