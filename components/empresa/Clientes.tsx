import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { clientesEmpresa } from "@/content/empresa-pagina";

/**
 * Empresas con las que trabaja Syrius (pedido del cliente): solo texto, sin
 * logos — lista simple separada por punto medio, para no dar a entender que
 * hay un vínculo de marca/auspicio que sí existe con las marcas de Emerson.
 */
export function Clientes() {
  return (
    <section className="bg-tint-panel py-14 md:py-20">
      <Container>
        <SectionHeading
          title="Empresas que confían en nosotros"
          align="center"
          className="mx-auto max-w-2xl"
        />
        <Reveal className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-3 gap-y-2">
          {clientesEmpresa.map((nombre, i) => (
            <span key={nombre} className="flex items-center gap-3">
              <span className="text-body font-bold text-primary">{nombre}</span>
              {i < clientesEmpresa.length - 1 ? (
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-slate-300" />
              ) : null}
            </span>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
