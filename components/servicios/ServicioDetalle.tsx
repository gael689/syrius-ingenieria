import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { CTABand } from "@/components/common/CTABand";
import { Incluye } from "@/components/servicios/Incluye";
import type { ServicioDetalle as ServicioDetalleData } from "@/content/servicios-pagina";

type ServicioDetalleProps = {
  data: ServicioDetalleData;
};

/**
 * Layout compartido por las 3 subpáginas de Servicios: encabezado, texto
 * obligatorio (docs/06, no modificable), bullets de "qué incluye" y CTA.
 */
export function ServicioDetalle({ data }: ServicioDetalleProps) {
  return (
    <>
      <PageHeader eyebrow={data.eyebrow} title={data.title} />

      <Section>
        <div className="prose-measure flex flex-col gap-8">
          <p className="text-body text-text-muted">{data.textoObligatorio}</p>
          <Incluye bullets={data.bullets} />
        </div>
      </Section>

      <CTABand
        title="¿Necesitás este servicio?"
        text="Contanos tu caso y te asesoramos sin compromiso."
        buttonLabel="Contactanos"
        buttonHref="/contacto"
      />
    </>
  );
}
