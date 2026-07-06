import { Section } from "@/components/layout/Section";
import { rubros } from "@/content/home";

/**
 * Franja de rubros/industrias que atiende Syrius. Pills sobrias, sin recargar.
 */
export function SectorsStrip() {
  return (
    <Section variant="subtle">
      <div className="flex flex-col items-center gap-6 text-center">
        <p className="text-eyebrow uppercase text-primary">
          Industrias que atendemos
        </p>
        <ul className="flex flex-wrap justify-center gap-3">
          {rubros.map((r) => (
            <li
              key={r}
              className="rounded-full border border-border bg-surface px-4 py-2 text-small text-text-muted"
            >
              {r}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
