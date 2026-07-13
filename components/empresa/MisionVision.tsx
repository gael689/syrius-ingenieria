import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/common/Reveal";
import { empresaPagina, valoresEmpresa } from "@/content/empresa-pagina";

/** Acento de marca: degradé navy → gris pizarra sobre una palabra/frase corta. */
function Acento({ children }: { children: string }) {
  return (
    <span className="bg-gradient-to-r from-primary to-slate-600 bg-clip-text text-transparent">
      {children}
    </span>
  );
}

/**
 * Misión, Visión y Valores como 3 filas de un mismo bloque (mismo fondo,
 * un solo color de borde a borde, mismo nivel de título), autocontenida —
 * encabezados con acento en degradé para darle riqueza visual sin salir
 * de la paleta de marca. Ancho completo, alineado con el Header.
 */
export function MisionVision() {
  return (
    <section className="bg-tint-panel py-14 md:py-20">
      <Container>
        <Reveal className="mx-auto w-full">
          <div className="grid gap-10 md:grid-cols-2 md:gap-0">
            <div className="flex flex-col gap-3 md:border-r md:border-primary/15 md:pr-12">
              <h3 className="text-h1 font-bold">
                <Acento>Misión</Acento>
              </h3>
              <p className="text-[1.125rem] leading-[1.7] text-text">
                {empresaPagina.mision}
              </p>
            </div>
            <div className="flex flex-col gap-3 md:pl-12">
              <h3 className="text-h1 font-bold">
                <Acento>Visión</Acento>
              </h3>
              <p className="text-[1.125rem] leading-[1.7] text-text">
                {empresaPagina.vision}
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-primary/15 pt-12">
            <h3 className="text-h1 font-bold">
              <Acento>Nuestros valores</Acento>
            </h3>
            <div className="mt-6 divide-y divide-primary/10">
              {valoresEmpresa.map((v) => (
                <div
                  key={v.titulo}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:gap-10"
                >
                  <span className="shrink-0 text-body font-semibold text-primary sm:w-56">
                    {v.titulo}
                  </span>
                  <span className="text-body text-text-muted">{v.texto}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
