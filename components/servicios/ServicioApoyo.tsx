import { Container } from "@/components/layout/Container";
import { GrillaTarjetas } from "@/components/common/GrillaTarjetas";
import { PanelLista } from "@/components/common/PanelLista";
import type { ServicioDetalle } from "@/content/servicios-detalle";

/** Cuándo llamar y qué equipos se atienden, en la página de un servicio. */
export function ServicioApoyo({ detalle }: { detalle: ServicioDetalle }) {
  return (
    <section className="bg-primary-50 py-14 md:py-20">
      <Container className="flex flex-col gap-12">
        <PanelLista titulo="Cuándo conviene llamarnos" items={detalle.cuando} />
        <div>
          <h2 className="mb-6 text-h2 font-semibold text-text md:text-h1">Con qué trabajamos</h2>
          <GrillaTarjetas tarjetas={detalle.equipos} />
        </div>
      </Container>
    </section>
  );
}
