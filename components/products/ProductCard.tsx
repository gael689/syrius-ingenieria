import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import type { Producto } from "@/lib/types";

type ProductCardProps = {
  producto: Producto;
};

/**
 * Ficha de producto Emerson: imagen + marca + nombre + descripción + link
 * externo "Ver en Emerson" (redirect, no navegación interna).
 */
export function ProductCard({ producto }: ProductCardProps) {
  return (
    <div className="flex flex-col overflow-hidden rounded-md border border-border bg-surface shadow-sm transition-shadow duration-150 hover:shadow-md">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={producto.image}
          alt={producto.nombre}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Badge tone="neutral">{producto.marca}</Badge>
        <h3 className="text-h3 font-semibold text-text">{producto.nombre}</h3>
        <p className="flex-1 text-small text-text-muted">
          {producto.descripcion}
        </p>
        <a
          href={producto.emersonUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-small font-medium text-primary hover:underline"
        >
          Ver en Emerson
          <Icon name="arrowRight" size={16} />
        </a>
      </div>
    </div>
  );
}
