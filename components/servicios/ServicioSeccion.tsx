import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Incluye } from "@/components/servicios/Incluye";
import { Reveal } from "@/components/common/Reveal";
import type { ServicioDetalle as ServicioDetalleData } from "@/content/servicios-pagina";

type ServicioSeccionProps = {
  id: string;
  data: ServicioDetalleData;
  image: string;
  imageSide: "left" | "right";
  variant?: "default" | "subtle";
};

/**
 * Una de las 3 secciones apiladas de /servicios: texto (con el párrafo
 * obligatorio de docs/06, sin modificar) + foto, intercalados por lado.
 */
export function ServicioSeccion({
  id,
  data,
  image,
  imageSide,
  variant = "default",
}: ServicioSeccionProps) {
  const imageOrder = imageSide === "right" ? "md:order-last" : "";

  return (
    <Section id={id} variant={variant}>
      <Reveal>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className={`relative aspect-[4/3] overflow-hidden rounded-lg ${imageOrder}`}>
            <Image
              src={image}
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
              <p className="text-body text-text-muted">{data.textoObligatorio}</p>
            </div>
            <Incluye bullets={data.bullets} />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
