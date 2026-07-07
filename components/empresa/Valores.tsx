import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { valoresEmpresa } from "@/content/empresa-pagina";

/**
 * Grilla de valores (icono + palabra), sobria, 6 ítems (docs/04).
 */
export function Valores() {
  return (
    <Section variant="subtle">
      <SectionHeading eyebrow="Cómo trabajamos" title="Nuestros valores" />
      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
        {valoresEmpresa.map((v) => (
          <li
            key={v.titulo}
            className="flex items-center gap-3 rounded-md border border-border bg-surface p-5"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-primary-50 text-primary">
              <Icon name={v.icon} size={20} />
            </span>
            <span className="text-body font-medium text-text">{v.titulo}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
