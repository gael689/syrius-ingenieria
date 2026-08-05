import { ServicioSeccion } from "@/components/servicios/ServicioSeccion";

type VistaPreviaServicioProps = {
  titulo: string;
  texto: string;
  bullets: string[];
};

/**
 * Usa el componente real del sitio (`ServicioSeccion`), no una imitación —
 * ver docs/plan-panel-admin.md punto 7. Se actualiza en cada tecla, sin
 * tocar la base.
 */
export function VistaPreviaServicio({ titulo, texto, bullets }: VistaPreviaServicioProps) {
  return (
    <div className="overflow-hidden rounded-lg border-2 border-border">
      <p className="border-b-2 border-border bg-bg-subtle px-5 py-3 text-base font-semibold text-text-muted">
        Así se va a ver en la página Servicios
      </p>
      <div className="max-h-[36rem] overflow-y-auto">
        <ServicioSeccion
          id="preview-servicio"
          variant="default"
          data={{
            title: titulo || "Título del servicio",
            textoObligatorio: texto || "El texto principal aparece acá a medida que lo escribís.",
            bullets: bullets.length > 0 ? bullets : ["Los puntos que cargues aparecen acá"],
          }}
        />
      </div>
    </div>
  );
}
