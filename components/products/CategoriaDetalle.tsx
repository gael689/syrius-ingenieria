import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/common/Reveal";
import type { CategoriaDetalle as CategoriaDetalleData } from "@/content/productos";

type CategoriaDetalleProps = {
  data: CategoriaDetalleData;
  variant?: "default" | "subtle";
};

/**
 * Ficha "por tipo de producto": foto grande de la categoría + descripción
 * combinada de marca(s) + link externo al catálogo Emerson. Mismo patrón
 * visual que `ServicioSeccion`, sin fichas de modelo puntuales.
 */
export function CategoriaDetalle({ data, variant = "default" }: CategoriaDetalleProps) {
  return (
    <Section variant={variant}>
      <Reveal>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={data.image}
              alt={data.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent"
            />
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <p className="text-eyebrow uppercase text-primary">{data.eyebrow}</p>
              <h2 className="text-h2 font-semibold text-text md:text-h1">
                {data.title}
              </h2>
              <Badge tone="neutral" className="w-fit">
                {data.marca}
              </Badge>
              <p className="text-body text-text-muted">{data.descripcion}</p>
            </div>
            <div>
              <Button
                href={data.catalogoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                Ver catálogo en Emerson
                <Icon name="arrowRight" size={18} />
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
