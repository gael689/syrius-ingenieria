import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { GrillaTarjetas } from "@/components/common/GrillaTarjetas";
import { PanelLista } from "@/components/common/PanelLista";
import type { FichaProducto } from "@/content/fichas-productos";

/** Modelos, aplicaciones y datos para cotizar de una ficha de producto. */
export function FichaAmpliada({ ficha }: { ficha: FichaProducto }) {
  return (
    <section className="bg-primary-50 py-14 md:py-20">
      <Container className="flex flex-col gap-12">
        <div>
          <h2 className="mb-6 text-h2 font-semibold text-text md:text-h1">Líneas y modelos</h2>
          <GrillaTarjetas tarjetas={ficha.modelos.map((m) => ({ titulo: m.nombre, texto: m.texto }))} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <PanelLista titulo="Dónde se usa" items={ficha.aplicaciones} />
          <PanelLista
            titulo="Qué necesitamos para cotizar"
            texto="Si no tenés todo, mandanos lo que sepas."
            items={ficha.datosParaCotizar}
          />
        </div>
        {ficha.servicio ? (
          <Button href={`/servicios/${ficha.servicio}`} variant="secondary" size="lg" className="w-fit">
            Ver el servicio técnico relacionado
          </Button>
        ) : null}
      </Container>
    </section>
  );
}
