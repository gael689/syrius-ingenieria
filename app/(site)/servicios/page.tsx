import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServicioSeccion } from "@/components/servicios/ServicioSeccion";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { getServicios } from "@/lib/cms/servicios";
import { createStaticClient } from "@/lib/supabase/static";
import type { FotoServicio } from "@/components/servicios/FotosServicio";
import { JsonLd } from "@/components/seo/JsonLd";
import { schemaServicios, schemaBreadcrumb } from "@/lib/seo/schemas";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Ingeniería, mantenimiento y reparación de válvulas de control y seguridad, calibración de instrumentos y automatización de procesos, con taller propio en Bahía Blanca.",
  alternates: { canonical: "/servicios" },
  openGraph: {
    title: "Servicios · SYRIUS Ingeniería SRL",
    description:
      "Ingeniería, mantenimiento de válvulas, calibración de instrumentos y automatización para la industria de la región.",
    url: "/servicios",
  },
};

/**
 * Fotos propias del taller de SYRIUS por servicio: no son contenido editable
 * desde el panel (la tabla `servicios` no modela galerías), así que quedan
 * acá, referenciadas por el `slug` del servicio en la base.
 */
const FOTOS_POR_SERVICIO: Record<string, FotoServicio[]> = {
  "mantenimiento-valvulas": [
    {
      src: "/images/servicios/taller-valvulas.jpg",
      alt: "Dos válvulas de control Fisher con actuador neumático en el taller de SYRIUS Ingeniería",
    },
    {
      src: "/images/servicios/taller-fisher.jpg",
      alt: "Válvula Fisher desarmada sobre la morsa durante una reparación",
    },
    {
      src: "/images/servicios/taller-valvulas-2.jpg",
      alt: "Válvula de control Fisher lista para prueba en el taller",
    },
  ],
  instrumentos: [
    {
      src: "/images/servicios/banco-pruebas.jpg",
      alt: "Banco de prueba y calibración de instrumentos en el taller de SYRIUS Ingeniería",
    },
  ],
};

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
            fotos: FOTOS_POR_SERVICIO[servicio.slug],
          }}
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
