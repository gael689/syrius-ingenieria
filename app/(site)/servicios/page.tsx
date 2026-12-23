import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServicioSeccion } from "@/components/servicios/ServicioSeccion";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { getServicios } from "@/lib/cms/servicios";
import { createStaticClient } from "@/lib/supabase/static";
import { serviciosDetalle } from "@/content/servicios-detalle";
import { metadataPagina } from "@/lib/seo/metadata";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { schemaServicios, schemaBreadcrumb } from "@/lib/seo/schemas";

export const metadata: Metadata = metadataPagina({
  titulo: "Servicios industriales en Bahía Blanca",
  descripcion:
    "Ingeniería, mantenimiento y reparación de válvulas de control y seguridad, calibración de instrumentos y automatización de procesos, con taller propio en Bahía Blanca.",
  ruta: "/servicios",
  imagen: "/images/servicios/servicios.jpg",
});

export default async function ServiciosPage() {
  const servicios = await getServicios(createStaticClient());

  return (
    <>
      <JsonLd schema={schemaServicios(servicios)} />
      <JsonLd
        schema={schemaBreadcrumb([
          { nombre: "Inicio", ruta: "/" },
          { nombre: "Servicios", ruta: "/servicios" },
        ])}
      />

      <PageHeader
        title="Servicios de ingeniería y mantenimiento"
        lead="Acompañamos a la industria con servicios especializados de ingeniería, mantenimiento de válvulas e instrumentos, para operar procesos más seguros, eficientes y confiables."
        image="/images/servicios/servicios.jpg"
        imageAlt="Taller de SYRIUS Ingeniería con válvulas de control Fisher y herramental listos para servicio"
      />

      {servicios.map((servicio, i) => (
        <ServicioSeccion
          key={servicio.id}
          id={servicio.slug}
          variant={i % 2 === 0 ? "default" : "subtle"}
          data={{
            title: servicio.titulo,
            textoObligatorio: servicio.texto,
            bullets: servicio.bullets,
            fotos: serviciosDetalle[servicio.slug]?.fotos,
          }}
          acciones={
            <Button href={`/servicios/${servicio.slug}`} size="lg">
              Ver más sobre {servicio.titulo}
            </Button>
          }
        />
      ))}

      <Reveal>
        <CTABand
          title="¿Necesitás alguno de estos servicios?"
          text="Contanos tu caso y te asesoramos sin compromiso."
          buttonLabel="Contactanos"
          buttonHref="/contacto"
        />
      </Reveal>
    </>
  );
}
