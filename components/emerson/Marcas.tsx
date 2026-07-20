import type { CSSProperties } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/common/Reveal";
import { marcasEmerson, type Marca } from "@/content/emerson-pagina";
import { conMarcaEmerson } from "@/lib/textEmphasis";

/**
 * Una card de marca: foto de producto completa (sin recortar — son fotos
 * aisladas sobre blanco, `object-contain`), fondo blanco liso (mismo que
 * el de la foto — nada de gris detrás, para que no se note la costura
 * entre los dos fondos), + el nombre suelto abajo en el color real de la
 * marca + botón a la página oficial de la marca en emerson.com.
 */
function MarcaCard({ m, delayMs }: { m: Marca; delayMs: number }) {
  return (
    <Reveal delayMs={delayMs} className="w-full">
      <div className="group relative overflow-hidden rounded-md border border-border bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
        <div className="relative aspect-[3/4]">
          <Image
            src={m.image}
            alt={`Producto ${m.nombre}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col items-start gap-3 px-5 py-4">
          <div className="flex flex-col gap-1">
            <span className="text-h3 font-bold" style={{ color: m.color }}>
              {m.nombre}
            </span>
            <p className="text-small text-text-muted">{m.descripcion}</p>
          </div>
          <a
            href={m.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-small font-semibold transition-colors duration-150 hover:bg-[var(--marca-color)] hover:text-white"
            style={{ "--marca-color": m.color, borderColor: m.color, color: m.color } as CSSProperties}
          >
            Ver marca
            <Icon name="arrowRight" size={14} />
          </a>
        </div>
      </div>
    </Reveal>
  );
}

/**
 * Grilla de marcas del grupo Emerson que Syrius ofrece (docs/05). Fotos de
 * producto completas (sin recortar, fondo blanco liso) con el nombre suelto
 * abajo en el color real de cada marca — no un color genérico — para que
 * se reconozca de un vistazo.
 * Primera fila de 4, segunda de 3 (orden pedido por el cliente) — dos
 * grillas separadas en vez de flex-wrap, para controlar el corte exacto.
 * Fondo propio (un solo color) para no repetir el de la sección anterior.
 */
export function Marcas() {
  const [primeraFila, segundaFila] = [marcasEmerson.slice(0, 4), marcasEmerson.slice(4)];

  return (
    <section className="bg-primary-50 py-14 md:py-20">
      <Container>
        <SectionHeading
          title={conMarcaEmerson("Marcas de Emerson Automation Solutions")}
          subtitle="Estas son algunas de las marcas que representamos; el portafolio de Emerson incluye muchas más."
        />
        <div className="mt-10 flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {primeraFila.map((m, i) => (
              <MarcaCard key={m.slug} m={m} delayMs={i * 60} />
            ))}
          </div>
          <div className="mx-auto grid w-full max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
            {segundaFila.map((m, i) => (
              <MarcaCard key={m.slug} m={m} delayMs={(primeraFila.length + i) * 60} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
