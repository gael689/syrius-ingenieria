import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { marcasEmerson } from "@/content/emerson-pagina";

/**
 * Grilla sobria con las marcas del grupo Emerson que Syrius ofrece (docs/05).
 * Sin logos por ahora (no hotlinkear assets de Emerson): nombre + rubro.
 */
export function Marcas() {
  return (
    <Section variant="subtle">
      <SectionHeading
        eyebrow="Nuestro portafolio"
        title="Marcas del grupo Emerson"
      />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {marcasEmerson.map((m) => (
          <li
            key={m.nombre}
            className="rounded-md border border-border bg-surface p-5"
          >
            <p className="text-body font-semibold text-text">{m.nombre}</p>
            <p className="text-small text-text-muted">{m.descripcion}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
