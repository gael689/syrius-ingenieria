import { Section } from "@/components/layout/Section";
import { ProductCard } from "@/components/products/ProductCard";
import type { Producto } from "@/lib/types";

type ProductGridProps = {
  productos: Producto[];
  variant?: "default" | "subtle";
};

/** Grilla de fichas de producto (2-3 columnas según viewport). */
export function ProductGrid({ productos, variant = "default" }: ProductGridProps) {
  return (
    <Section variant={variant}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {productos.map((producto) => (
          <ProductCard key={producto.slug} producto={producto} />
        ))}
      </div>
    </Section>
  );
}
