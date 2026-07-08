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
    <div className="flex flex-col gap-4 bg-primary p-8 text-text-invert">
      <span className="grid h-11 w-11 place-items-center rounded-md bg-white/10 text-text-invert">
        <Icon name={icon} size={22} />
      </span>
      <p className="text-eyebrow uppercase text-slate-300">{label}</p>
      <p className="text-body text-slate-200">{texto}</p>
    </div>
  );
}

/**
 * Misión y Visión, en dos bloques navy lado a lado (docs/04) — contrastan
 * contra el fondo claro de la sección en vez de ser cards blancas.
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
