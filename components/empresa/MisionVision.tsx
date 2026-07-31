import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/common/Reveal";
import { LineaAcento, LineaAcentoVertical } from "@/components/common/LineaAcento";
import { Icon } from "@/components/ui/Icon";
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
 * Misión, Visión y Valores. El bloque quedaba demasiado sobrio (pedido del
 * cliente) y la solución NO es meterlo en tarjetas: el relieve lo dan la
 * textura del fondo, filetes gruesos y movimiento al hacer scroll.
 *
 * - Fondo: dos halos navy en esquinas opuestas, para que no se lea como un
 *   rectángulo de color plano. Sin tramas de líneas (se probaron y molestan).
 * - Cada bloque abre con un filete grueso que se dibuja solo al entrar en
 *   pantalla.
 * - Las separaciones son gruesas y a la vista (4 px), en degradé para que se
 *   apaguen en las puntas en vez de cortar seco.
 * - Los valores cuelgan de un eje vertical que también se dibuja al entrar,
 *   con el ícono en un nodo que se rellena de navy en hover.
 */
export function MisionVision() {
  const bloques = [
    { titulo: "Misión", texto: empresaPagina.mision },
    { titulo: "Visión", texto: empresaPagina.vision },
  ];

  return (
    <section className="bg-tint-panel relative overflow-hidden py-14 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 size-[36rem] rounded-full bg-[radial-gradient(circle,var(--color-primary-50),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 -left-40 size-[34rem] rounded-full bg-[radial-gradient(circle,var(--color-primary-50),transparent_70%)]"
      />

      <Container className="relative">
        <div className="grid gap-12 md:grid-cols-2 md:gap-0">
          {bloques.map((b, i) => (
            <Reveal
              key={b.titulo}
              delayMs={i * 100}
              className={i === 0 ? "md:pr-14" : "md:pl-14"}
            >
              <div className="relative">
                {/* -left-14 deja la separación en el medio del canal, no
                    pegada al texto. */}
                {i === 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 hidden h-full w-1 rounded-full bg-gradient-to-b from-transparent via-primary/45 to-transparent md:-left-14 md:block"
                  />
                ) : null}

                <LineaAcento ancho={72} grosor={5} delayMs={i * 120} />

                <h3 className="mt-5 text-h1 font-bold">
                  <Acento>{b.titulo}</Acento>
                </h3>
                <p className="mt-4 text-[1.125rem] leading-[1.7] text-text">
                  {b.texto}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <span
          aria-hidden="true"
          className="mt-14 block h-1 w-full rounded-full bg-gradient-to-r from-primary/45 via-primary/30 to-transparent"
        />

        <div className="pt-12">
          <LineaAcento ancho={72} grosor={5} />
          <h3 className="mt-5 text-h1 font-bold">
            <Acento>Nuestros valores</Acento>
          </h3>

          <div className="relative mt-8">
            {/* Eje alineado al centro de los nodos (size-10 → 20px, menos
                media línea de 4px). */}
            <LineaAcentoVertical
              delayMs={150}
              className="absolute left-[18px] top-5 hidden w-1 rounded-full bg-gradient-to-b from-primary/50 via-primary/35 to-transparent sm:block sm:h-[calc(100%-3.5rem)]"
            />
            {valoresEmpresa.map((v, i) => (
              <Reveal key={v.titulo} delayMs={i * 70}>
                <div className="group relative flex items-start gap-5 rounded-md py-4 transition-colors duration-300 hover:bg-surface/60">
                  <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-primary/25 bg-bg text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-text-invert">
                    <Icon name={v.icon} size={18} />
                  </span>
                  <div className="flex flex-col gap-1.5 pt-1.5 sm:flex-row sm:items-baseline sm:gap-10">
                    <span className="shrink-0 text-body font-semibold text-primary sm:w-52">
                      {v.titulo}
                    </span>
                    <span className="text-body text-text-muted">{v.texto}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
