import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { clientesEmpresa } from "@/content/empresa-pagina";

/**
 * Tarjeta de logo: fondo blanco parejo para todas (algunos logos ya
 * vienen con fondo blanco propio, otros son transparentes o blancos
 * pensados para fondos oscuros — la tarjeta blanca + `invertir` los
 * empareja a todos en el mismo tratamiento visual).
 */
function LogoCard({
  nombre,
  logo,
  invertir,
  escala = 1,
  delayMs,
}: {
  nombre: string;
  logo: string;
  invertir?: boolean;
  /** Multiplicador sobre la altura base del logo (la tarjeta no cambia de tamaño). */
  escala?: number;
  delayMs: number;
}) {
  const alturaBase = 56; /* max-h-14 */

  return (
    <Reveal delayMs={delayMs}>
      <div className="flex aspect-[3/2] items-center justify-center rounded-md border border-border bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
        <Image
          src={logo}
          alt={nombre}
          width={160}
          height={80}
          style={{ maxHeight: alturaBase * escala }}
          className={`w-auto object-contain ${invertir ? "invert" : ""}`}
        />
      </div>
    </Reveal>
  );
}

/** Ajustes puntuales de tamaño para logos que se ven chicos frente al resto. */
const escalasPorLogo: Record<string, number> = {
  "Pampa Energía": 1.8,
  TGS: 2.25,
};

/**
 * Sección "Empresas que eligen trabajar con nosotros".
 *
 * Grilla pareja de logos, todos sobre tarjetas blancas del mismo tamaño
 * para que la sección se vea uniforme sin importar el fondo original de
 * cada logo.
 */
export function Clientes() {
  return (
    <section className="bg-tint-panel py-16 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            title={
              <span className="text-primary">
                Empresas que eligen trabajar con nosotros
              </span>
            }
            subtitle="Acompañamos a las principales empresas del sector energético, petroquímico e industrial de la región."
            align="center"
            className="mx-auto mb-14 max-w-3xl"
          />
        </Reveal>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-5">
          {clientesEmpresa.map((cliente, i) => (
            <LogoCard
              key={cliente.nombre}
              nombre={cliente.nombre}
              logo={cliente.logo}
              invertir={cliente.invertir}
              escala={escalasPorLogo[cliente.nombre] ?? 1}
              delayMs={i * 50}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
