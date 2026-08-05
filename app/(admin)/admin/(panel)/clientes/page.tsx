import type { Metadata } from "next";
import Image from "next/image";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { BotonAdmin } from "@/components/admin/BotonAdmin";
import { Mensaje } from "@/components/admin/Mensaje";
import { EstadoPublicado } from "@/components/admin/EstadoPublicado";
import { ControlesOrden } from "@/components/admin/ControlesOrden";
import { ConfirmarBorrado } from "@/components/admin/ConfirmarBorrado";
import { getClientes } from "@/lib/cms/clientes";
import {
  eliminarCliente,
  alternarPublicadoCliente,
  moverCliente,
} from "@/lib/cms/mutations/clientes";
import { urlDeImagen } from "@/lib/cms/storage";

export const metadata: Metadata = { title: "Logos de clientes" };

export default async function AdminClientesPage({
  searchParams,
}: {
  searchParams: Promise<{ exito?: string }>;
}) {
  const { exito } = await searchParams;
  const clientes = await getClientes();

  return (
    <div>
      <EncabezadoPantalla
        titulo="Logos de clientes"
        explicacion='Estos logos se muestran en la sección "Empresas que eligen trabajar con nosotros" de la página Empresa.'
        verEnElSitioHref="/empresa"
        acciones={<BotonAdmin href="/admin/clientes/nuevo">Agregar empresa</BotonAdmin>}
      />

      <Mensaje tipo={exito} cerrarHref="/admin/clientes" />

      {clientes.length === 0 ? (
        <div className="rounded-lg border-2 border-dashed border-border bg-surface p-10 text-center">
          <p className="text-2xl font-semibold text-text">Todavía no cargaste ninguna empresa</p>
          <p className="mx-auto mt-2 max-w-md text-lg text-text-muted">
            Cada logo que agregues aparece en la grilla de &quot;Empresas que eligen trabajar con
            nosotros&quot;, en la página Empresa.
          </p>
          <div className="mt-6">
            <BotonAdmin href="/admin/clientes/nuevo">Agregar la primera</BotonAdmin>
          </div>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {clientes.map((c, i) => (
            <li
              key={c.id}
              className="flex flex-col gap-4 rounded-lg border-2 border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <ControlesOrden
                  id={c.id}
                  esPrimero={i === 0}
                  esUltimo={i === clientes.length - 1}
                  accion={moverCliente}
                />
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-border bg-white">
                  <Image
                    src={urlDeImagen(c.logo)}
                    alt={c.nombre}
                    fill
                    sizes="64px"
                    className={`object-contain p-2 ${c.invertir ? "invert" : ""}`}
                  />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-text">{c.nombre}</p>
                  <div className="mt-3">
                    <EstadoPublicado
                      id={c.id}
                      publicadoInicial={c.publicado}
                      accion={alternarPublicadoCliente}
                    />
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 gap-3">
                <BotonAdmin href={`/admin/clientes/${c.id}`} variant="secondary">
                  Editar
                </BotonAdmin>
                <ConfirmarBorrado
                  nombre={c.nombre}
                  consecuencia={`El logo de "${c.nombre}" va a dejar de aparecer en la página Empresa.`}
                  accion={eliminarCliente.bind(null, c.id)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
