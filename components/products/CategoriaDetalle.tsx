import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { StatementPanel } from "@/components/common/StatementPanel";
import type { CategoriaDetalle as CategoriaDetalleData } from "@/content/productos";

type CategoriaDetalleProps = {
  data: CategoriaDetalleData;
};

/**
 * Descripción combinada de marca(s) + link externo al catálogo Emerson, sin
 * repetir la foto/título que ya muestra el `PageHeader` de la página. Mismo
 * panel centrado que el resto del sitio (`StatementPanel`, autocontenido);
 * la marca va como pre-título, no como badge suelto.
 */
export function CategoriaDetalle({ data }: CategoriaDetalleProps) {
  return (
    <StatementPanel eyebrow={data.marca} parrafos={[data.descripcion]}>
      <Button
        href={data.catalogoUrl}
        target="_blank"
        rel="noopener noreferrer"
        variant="secondary"
      >
        Ver catálogo en Emerson
        <Icon name="arrowRight" size={18} />
      </Button>
    </StatementPanel>
  );
}
