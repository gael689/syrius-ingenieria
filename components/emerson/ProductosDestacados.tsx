"use client";

import { useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/common/Reveal";
import { DestacadoCard } from "@/components/emerson/DestacadoCard";
import { conMarcaEmerson } from "@/lib/textEmphasis";
import type { ProductoDestacado } from "@/lib/cms/types";

/**
 * Vidriera de productos Emerson a la entrada de /emerson, antes de "Marcas
 * del grupo Emerson". Carrusel contenido (mismo ancho que el resto de la
 * página, no full-bleed): 3 tarjetas visibles en desktop, scroll horizontal
 * nativo con snap + flechas para ir de a una. Modelos puntuales pedidos por
 * el cliente, con foto real de cada uno (aisladas sobre blanco — por eso
 * `object-contain`, no `object-cover`, para no recortar el producto).
 */
export function ProductosDestacados({ destacados }: { destacados: ProductoDestacado[] }) {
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
            title={conMarcaEmerson("Productos destacados de EMERSON Automation Solutions")}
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
              {destacados.map((p) => (
                <DestacadoCard
                  key={p.slug}
                  nombre={p.nombre}
                  descripcion={p.descripcion}
                  image={p.imagen}
                />
              ))}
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
