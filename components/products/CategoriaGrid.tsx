import { Section } from "@/components/layout/Section";
import { PhotoCard } from "@/components/common/PhotoCard";
import type { CategoriaCard } from "@/content/productos";

type CategoriaGridProps = {
  categorias: CategoriaCard[];
  variant?: "default" | "subtle";
};

/** Grilla de categorías/subcategorías de Productos, con foto en vez de ícono. */
export function CategoriaGrid({ categorias, variant = "default" }: CategoriaGridProps) {
  return (
    <Section variant={variant}>
      <div
        className={`grid gap-6 sm:grid-cols-2 ${
          categorias.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
        }`}
      >
        {categorias.map((c) => (
          <PhotoCard
            key={c.href}
            src={c.image}
            alt={c.titulo}
            title={c.titulo}
            text={c.texto}
            href={c.href}
          />
        ))}
      </div>
    </Section>
  );
}
