import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { CategoriaDetalle as CategoriaDetalleData } from "@/content/productos";

type CategoriaDetalleProps = {
  data: CategoriaDetalleData;
};

/**
 * Descripción de marca(s) + link externo al catálogo Emerson, a dos columnas:
 * texto a la izquierda, foto de producto a la derecha. La imagen es la misma
 * que usa el `PageHeader` de la página como fondo del hero (mismo `data.image`
 * en los dos lugares) — no hay un campo de imagen separado.
 */
export function CategoriaDetalle({ data }: CategoriaDetalleProps) {
  return (
    <section className="bg-tint-panel py-14 md:py-20">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <div className="flex flex-col gap-5">
            <span className="text-eyebrow uppercase tracking-[0.14em] text-primary">
              {data.marca}
            </span>
            <p className="text-[1.125rem] leading-[1.7] text-text-muted">
              {data.descripcion}
            </p>
            <Button
              href={data.catalogoUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              className="w-fit"
            >
              Ver catálogo en Emerson
              <Icon name="arrowRight" size={18} />
            </Button>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-md shadow-sm">
            <Image
              src={data.image}
              alt={data.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
