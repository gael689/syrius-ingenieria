import type { CSSProperties } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/common/Reveal";
import { marcasEmerson, type Marca } from "@/content/emerson-pagina";
import { conMarcaEmerson } from "@/lib/textEmphasis";

/**
 * Una card de marca: foto de producto completa, `object-contain`, fondo
 * blanco liso. Caja `4/3` pareja para las 8 tarjetas (2x2 en mobile, 4x2 en
 * desktop) — con las 8 usando fotos de producto reales (ya no un logo
 * suelto para Keystone/Biffi) quedan a un tamaño mucho más parejo entre sí.
 */
function MarcaCard({ m, delayMs }: { m: Marca; delayMs: number }) {
  return (
    <Reveal delayMs={delayMs} className="w-full">
      <div className="group relative overflow-hidden rounded-md border border-border bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
        <div className="relative aspect-[4/3]">
          <Image
            src={m.image}
            alt={`Producto ${m.nombre}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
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
 * 8 marcas, grilla pareja de 4 columnas (2 filas en desktop).
 * Fondo propio (un solo color) para no repetir el de la sección anterior.
 */
export function Marcas() {
  return (
    <section className="bg-primary-50 py-14 md:py-20">
      <Container>
        <SectionHeading
          title={conMarcaEmerson("Marcas de EMERSON Automation Solutions")}
          subtitle="Estas son algunas de las marcas que representamos; el portafolio de EMERSON incluye muchas más."
        />
        <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {marcasEmerson.map((m, i) => (
            <MarcaCard key={m.slug} m={m} delayMs={i * 60} />
          ))}
        </div>
      </Container>
    </section>
  );
}
