import type { Metadata } from "next";
import Image from "next/image";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { BotonAdmin } from "@/components/admin/BotonAdmin";
import { Mensaje } from "@/components/admin/Mensaje";
import { EstadoPublicado } from "@/components/admin/EstadoPublicado";
import { ControlesOrden } from "@/components/admin/ControlesOrden";
import { ConfirmarBorrado } from "@/components/admin/ConfirmarBorrado";
import { getDestacados } from "@/lib/cms/destacados";
import {
  eliminarDestacado,
  alternarPublicadoDestacado,
  moverDestacado,
} from "@/lib/cms/mutations/destacados";
import { urlDeImagen } from "@/lib/cms/storage";

export const metadata: Metadata = { title: "Productos destacados" };

export default async function AdminDestacadosPage({
  searchParams,
}: {
  searchParams: Promise<{ exito?: string }>;
}) {
  const { exito } = await searchParams;
  const destacados = await getDestacados();

  return (
    <div>
      <EncabezadoPantalla
        titulo="Productos destacados"
        explicacion='Estas son las tarjetas del carrusel "Productos destacados de EMERSON Automation Solutions", al entrar a la página EMERSON.'
        verEnElSitioHref="/emerson"
        acciones={<BotonAdmin href="/admin/destacados/nuevo">Agregar producto</BotonAdmin>}
      />

      <Mensaje tipo={exito} cerrarHref="/admin/destacados" />

      {destacados.length === 0 ? (
        <div className="rounded-lg border-2 border-dashed border-border bg-surface p-10 text-center">
          <p className="text-2xl font-semibold text-text">Todavía no cargaste ningún producto</p>
          <p className="mx-auto mt-2 max-w-md text-lg text-text-muted">
            Cada producto que agregues aparece como una tarjeta en el carrusel de la página
            EMERSON.
          </p>
          <div className="mt-6">
            <BotonAdmin href="/admin/destacados/nuevo">Agregar el primero</BotonAdmin>
          </div>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {destacados.map((d, i) => (
            <li
              key={d.id}
              className="flex flex-col gap-4 rounded-lg border-2 border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <ControlesOrden
                  id={d.id}
                  esPrimero={i === 0}
                  esUltimo={i === destacados.length - 1}
                  accion={moverDestacado}
                />
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-border bg-white">
                  <Image
                    src={urlDeImagen(d.imagen)}
                    alt={d.nombre}
                    fill
                    sizes="64px"
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-text">{d.nombre}</p>
                  <p className="mt-1 max-w-xl text-base text-text-muted">{d.descripcion}</p>
                  <div className="mt-3">
                    <EstadoPublicado
                      id={d.id}
                      publicadoInicial={d.publicado}
                      accion={alternarPublicadoDestacado}
                    />
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 gap-3">
                <BotonAdmin href={`/admin/destacados/${d.id}`} variant="secondary">
                  Editar
                </BotonAdmin>
                <ConfirmarBorrado
                  nombre={d.nombre}
                  consecuencia={`"${d.nombre}" va a dejar de aparecer en el carrusel de la página EMERSON.`}
                  accion={eliminarDestacado.bind(null, d.id)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
