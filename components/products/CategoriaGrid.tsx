import { Container } from "@/components/layout/Container";
import { SolutionCard } from "@/components/home/SolutionCard";
import { Reveal } from "@/components/common/Reveal";
import type { CategoriaCard } from "@/content/productos";

type CategoriaGridProps = {
  categorias: CategoriaCard[];
  variant?: "default" | "subtle";
};

/**
 * Grilla de categorías/subcategorías de Productos. Reutiliza `SolutionCard`
 * tal cual el Inicio (mismo aspecto, overlay marcado y botón visible), más
 * grande que antes: máximo 3 por fila (`flex-wrap` en vez de CSS grid, para
 * que una fila incompleta quede centrada). Fondo propio de un solo color
 * por sección (sin blanco); `variant` alterna el tono si hace falta.
 */
export function CategoriaGrid({
  categorias,
  variant = "default",
}: CategoriaGridProps) {
  return (
    <section
      className={`py-14 md:py-20 ${
        variant === "subtle" ? "bg-primary-50" : "bg-tint-panel"
      }`}
    >
      <Container>
        <div className="flex flex-wrap justify-center gap-6">
          {categorias.map((c, i) => (
            <Reveal
              key={c.href}
              delayMs={i * 60}
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <SolutionCard
                src={c.image}
                alt={c.titulo}
                title={c.titulo}
                text={c.texto}
                href={c.href}
                ctaLabel={`Ver ${c.titulo}`}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
