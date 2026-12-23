import type { ReactNode } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/common/Reveal";
import { conEnfasis } from "@/lib/textEmphasis";
import type { CategoriaDetalleVista as CategoriaDetalleData } from "@/lib/cms/types";

type CategoriaDetalleProps = {
  data: CategoriaDetalleData;
  /** true para vista previa con una imagen recién elegida en el panel (URL `blob:` local). */
  unoptimized?: boolean;
  /** Botones de consulta, antes del link al catálogo de EMERSON. */
  acciones?: ReactNode;
};

/**
 * Descripción de marca(s) + link externo al catálogo Emerson, a dos columnas:
 * texto a la izquierda, foto de producto a la derecha. La imagen es la misma
 * que usa el `PageHeader` de la página como fondo del hero (mismo `data.image`
 * en los dos lugares) — no hay un campo de imagen separado.
 */
export function CategoriaDetalle({ data, unoptimized = false, acciones }: CategoriaDetalleProps) {
  return (
    <section className="bg-tint-panel py-14 md:py-20">
      <Container>
        <Reveal className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <div className="flex flex-col gap-5">
            <span className="text-eyebrow uppercase tracking-[0.14em] text-primary">
              {data.marca}
            </span>
            <p className="text-[1.25rem] font-medium leading-[1.6] text-text md:text-[1.375rem]">
              {conEnfasis(
                data.descripcion,
                "bg-gradient-to-r from-primary to-slate-600 bg-clip-text font-bold text-transparent"
              )}
            </p>
            {acciones}
            <Button
              href={data.catalogoUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              className="-ml-4 w-fit"
            >
              Ver catálogo en EMERSON
              <Icon name="arrowRight" size={18} />
            </Button>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-md shadow-sm">
            <Image
              src={data.image}
              alt={data.title}
              fill
              unoptimized={unoptimized}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
