"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/common/Reveal";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { productosDestacados } from "@/content/emerson-pagina";
import { empresa } from "@/content/empresa";
import { conMarcaEmerson } from "@/lib/textEmphasis";

/**
 * Vidriera de productos Emerson a la entrada de /emerson, antes de "Marcas
 * del grupo Emerson". Carrusel contenido (mismo ancho que el resto de la
 * página, no full-bleed): 3 tarjetas visibles en desktop, scroll horizontal
 * nativo con snap + flechas para ir de a una. Modelos puntuales pedidos por
 * el cliente, con foto real de cada uno (aisladas sobre blanco — por eso
 * `object-contain`, no `object-cover`, para no recortar el producto).
 */
export function ProductosDestacados() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 4);
  };

  const scroll = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.offsetWidth + 24 : el.clientWidth / 3;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <section className="bg-surface py-14 md:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            title={conMarcaEmerson("Productos destacados de Emerson Automation Solutions")}
            subtitle="Una selección de las categorías más consultadas. Contanos qué necesita tu planta y te asesoramos al instante."
          />

          <div className="relative mt-10">
            <button
              type="button"
              onClick={() => scroll(-1)}
              disabled={atStart}
              aria-label="Producto anterior"
              className="absolute -left-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-surface shadow-md transition-opacity duration-150 disabled:opacity-0 sm:grid md:-left-5"
            >
              <Icon name="chevronLeft" size={20} className="text-primary" />
            </button>

            <div
              ref={trackRef}
              onScroll={updateEdges}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {productosDestacados.map((p) => {
                const mensaje = encodeURIComponent(
                  `Hola, quería consultar sobre ${p.nombre}`
                );
                return (
                  <div
                    key={p.slug}
                    data-card
                    className="flex w-[80%] shrink-0 snap-start flex-col overflow-hidden rounded-md border border-border bg-surface shadow-sm sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                  >
                    <div className="relative aspect-[4/3] bg-white p-4">
                      <Image
                        src={p.image}
                        alt={p.nombre}
                        fill
                        sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 p-5">
                      <h3 className="text-h3 font-semibold text-text">{p.nombre}</h3>
                      <p className="flex-1 text-small text-text-muted">{p.descripcion}</p>
                      <a
                        href={`https://wa.me/${empresa.whatsapp}?text=${mensaje}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Consultar por WhatsApp sobre ${p.nombre}`}
                        className="mt-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-small font-semibold text-white transition-colors duration-150 hover:bg-[#1EBE5D]"
                      >
                        <WhatsAppIcon className="h-5 w-5" />
                        Consultar por WhatsApp
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scroll(1)}
              disabled={atEnd}
              aria-label="Siguiente producto"
              className="absolute -right-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-surface shadow-md transition-opacity duration-150 disabled:opacity-0 sm:grid md:-right-5"
            >
              <Icon name="chevronRight" size={20} className="text-primary" />
            </button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
