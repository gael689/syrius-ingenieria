import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/common/Reveal";
import { valoresEmpresa } from "@/content/empresa-pagina";

/**
 * Fila de valores (ícono + título + descripción corta), 5 ítems (docs/04).
 */
export function Valores() {
  return (
    <Section variant="subtle">
      <SectionHeading eyebrow="Cómo trabajamos" title="Nuestros valores" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {valoresEmpresa.map((v, i) => (
          <Reveal key={v.titulo} delayMs={i * 60}>
            <div className="flex h-full flex-col gap-3 bg-primary-50 p-5">
              <Icon name={v.icon} size={22} className="text-primary" />
              <div className="flex flex-col gap-1">
                <span className="text-body font-semibold text-text">
                  {v.titulo}
                </span>
                <span className="text-small text-text-muted">{v.texto}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
