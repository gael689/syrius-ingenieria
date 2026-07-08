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
 * Descripción combinada de marca(s) + link externo al catálogo Emerson, sin
 * repetir la foto/título que ya muestra el `PageHeader` de la página.
 */
export function CategoriaDetalle({ data, variant = "default" }: CategoriaDetalleProps) {
  return (
    <Section variant={variant}>
      <Reveal>
        <div className="prose-measure flex flex-col gap-5">
          <Badge tone="neutral" className="w-fit">
            {data.marca}
          </Badge>
          <p className="text-body text-text-muted">{data.descripcion}</p>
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
      </Reveal>
    </Section>
  );
}
