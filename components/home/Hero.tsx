import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { hero } from "@/content/home";

/**
 * Hero del Inicio: foto de planta a pantalla completa (100dvh), con el
 * Header transparente flotando encima (ver Header.tsx). `-mt-16 md:-mt-24`
 * compensa el alto del header en su estado transparente/inicial (h-16 en
 * mobile, h-24 desde md) para que la imagen arranque en el borde superior
 * real de la ventana.
 *
 * La foto es la oficina propia de SYRIUS, muy clara (paredes blancas, piso
 * de madera con luz cálida), así que el overlay va parejo en toda la imagen
 * (no solo en los bordes) y bien cargado, para que no compita en brillo con
 * el texto ni con el header. Título y bajada comparten el mismo ancho de
 * columna (mismo `max-w`), así no quedan disparejos; mismo peso tipográfico
 * en las dos partes del título, solo cambia el color.
 *
 * Las dos partes del título son `block`: el corte de renglón es fijo, así
 * "e instrumentación…" siempre arranca el segundo renglón (pedido del
 * cliente) en vez de depender de dónde caiga el wrap.
 */
export function Hero() {
  return (
    <section className="relative -mt-16 min-h-dvh overflow-hidden md:-mt-24">
      <Image
        src="/images/home/hero-oficina.jpg"
        alt="Oficinas de SYRIUS Ingeniería SRL en Bahía Blanca"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-primary-900/78" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-primary-900/55 via-transparent to-primary-900/70"
      />

      <Container className="relative flex min-h-dvh flex-col items-center justify-center py-28 text-center">
        <div className="flex max-w-3xl flex-col items-center gap-7">
          <h1 className="text-h1 font-bold tracking-tight md:text-[3.25rem] lg:text-[3.75rem]">
            <span className="block text-text-invert">{hero.tituloFuerte}</span>
            <span className="block text-slate-300">{hero.tituloSuave}</span>
          </h1>
          <p className="text-[1.25rem] leading-[1.6] text-slate-200 md:text-[1.5rem]">
            {hero.bajada}
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Button href="/contacto" size="lg" variant="inverse">
              Pedir cotización
            </Button>
            <Button
              href="#por-que-syrius"
              size="lg"
              variant="outline-inverse"
              className="shadow-lg shadow-black/30 transition-transform duration-200 hover:-translate-y-0.5"
            >
              Conocé Syrius Ingeniería SRL
              <Icon name="arrowRight" size={18} />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
