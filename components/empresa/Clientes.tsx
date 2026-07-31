import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { LogoCard } from "@/components/empresa/LogoCard";
import { clientesEmpresa } from "@/content/empresa-pagina";

/** Ajustes puntuales de tamaño para logos que se ven chicos frente al resto. */
const escalasPorLogo: Record<string, number> = {
  "Pampa Energía": 1.4,
  TGS: 1.6,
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
