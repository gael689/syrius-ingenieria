import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Incluye } from "@/components/servicios/Incluye";
import { FotosServicio } from "@/components/servicios/FotosServicio";
import { Reveal } from "@/components/common/Reveal";
import type { ServicioVista as ServicioDetalleData } from "@/lib/cms/types";

type ServicioSeccionProps = {
  id: string;
  data: ServicioDetalleData;
  variant?: "default" | "subtle";
  /** Botones debajo de "qué incluye". */
  acciones?: ReactNode;
};

/**
 * Una de las secciones apiladas de /servicios: centrada — título + párrafo
 * obligatorio de docs/06 (sin modificar) + qué incluye, y abajo las fotos
 * propias del taller cuando el servicio tiene. Un solo color de borde a
 * borde por sección; `variant` alterna entre dos tintes navy para que las
 * secciones no se repitan seguidas.
 */
export function ServicioSeccion({
  id,
  data,
  variant = "default",
  acciones,
}: ServicioSeccionProps) {
  return (
    <section
      id={id}
      className={`py-14 md:py-20 ${
        variant === "subtle" ? "bg-primary-50" : "bg-tint-panel"
      }`}
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-h1 font-bold tracking-tight text-primary md:text-display lg:text-[3.25rem]">
            {data.title}
          </h2>
          <p className="mx-auto mt-6 max-w-[65ch] text-[1.125rem] leading-[1.7] text-text-muted">
            {data.textoObligatorio}
          </p>
          <div className="mx-auto mt-8 max-w-md">
            <Incluye bullets={data.bullets} />
          </div>
          {acciones ? <div className="mt-8">{acciones}</div> : null}
          {data.fotos?.length ? <FotosServicio fotos={data.fotos} /> : null}
        </Reveal>
      </Container>
    </section>
  );
}
