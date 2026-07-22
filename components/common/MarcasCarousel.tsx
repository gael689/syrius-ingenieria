import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/common/Reveal";
import { marcasCarousel } from "@/content/emerson-pagina";

/**
 * Franja de logos a todo el ancho, loop infinito en CSS (`.animate-marquee`
 * en globals.css). Lista duplicada para que el recorrido sea continuo; se
 * pausa en hover. Corre siempre a la misma velocidad, sin importar
 * "reducir movimiento" del sistema (ver `MotionProvider`).
 */
export function MarcasCarousel() {
  const items = [...marcasCarousel, ...marcasCarousel];

  return (
    <section className="overflow-hidden border-y border-border bg-surface py-10">
      <Reveal>
        <Container>
          <p className="text-eyebrow mb-6 text-center uppercase text-text-muted">
            Marcas que representamos
          </p>
        </Container>
        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max gap-14">
            {items.map((m, i) => (
              <div
                key={`${m.slug}-${i}`}
                className="flex h-20 w-40 shrink-0 items-center justify-center transition-transform duration-200 hover:scale-110"
              >
                <Image
                  src={m.image}
                  alt={m.nombre}
                  width={150}
                  height={60}
                  className="max-h-16 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
