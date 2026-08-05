import type { Metadata } from "next";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { BotonAdmin } from "@/components/admin/BotonAdmin";
import { Mensaje } from "@/components/admin/Mensaje";
import { EstadoPublicado } from "@/components/admin/EstadoPublicado";
import { ControlesOrden } from "@/components/admin/ControlesOrden";
import { ConfirmarBorrado } from "@/components/admin/ConfirmarBorrado";
import { getServicios } from "@/lib/cms/servicios";
import { eliminarServicio, alternarPublicado, moverServicio } from "@/lib/cms/mutations/servicios";

export const metadata: Metadata = { title: "Servicios" };

export default async function AdminServiciosPage({
  searchParams,
}: {
  searchParams: Promise<{ exito?: string }>;
}) {
  const { exito } = await searchParams;
  const servicios = await getServicios();

  return (
    <div>
      <EncabezadoPantalla
        titulo="Servicios"
        explicacion='Cada servicio que ves acá es una sección propia en la página "Servicios" del sitio, y también aparece como ítem del menú "Servicios" arriba de todo.'
        verEnElSitioHref="/servicios"
        acciones={<BotonAdmin href="/admin/servicios/nuevo">Nuevo servicio</BotonAdmin>}
      />

      <Mensaje tipo={exito} cerrarHref="/admin/servicios" />

      {servicios.length === 0 ? (
        <div className="rounded-lg border-2 border-dashed border-border bg-surface p-10 text-center">
          <p className="text-2xl font-semibold text-text">Todavía no cargaste ningún servicio</p>
          <p className="mx-auto mt-2 max-w-md text-lg text-text-muted">
            Cada servicio que agregues aparece como una sección propia en la página Servicios y
            como ítem en el menú de arriba.
          </p>
          <div className="mt-6">
            <BotonAdmin href="/admin/servicios/nuevo">Crear el primer servicio</BotonAdmin>
          </div>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {servicios.map((s, i) => (
            <li
              key={s.id}
              className="flex flex-col gap-4 rounded-lg border-2 border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <ControlesOrden
                  id={s.id}
                  esPrimero={i === 0}
                  esUltimo={i === servicios.length - 1}
                  accion={moverServicio}
                />
                <div>
                  <p className="text-2xl font-semibold text-text">{s.titulo}</p>
                  <p className="mt-1 max-w-xl text-base text-text-muted">{s.texto}</p>
                  <div className="mt-3">
                    <EstadoPublicado id={s.id} publicadoInicial={s.publicado} accion={alternarPublicado} />
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 gap-3">
                <BotonAdmin href={`/admin/servicios/${s.id}`} variant="secondary">
                  Editar
                </BotonAdmin>
                <ConfirmarBorrado
                  nombre={s.titulo}
                  consecuencia={`La sección "${s.titulo}" va a dejar de existir en la página Servicios y en el menú de arriba.`}
                  accion={eliminarServicio.bind(null, s.id)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
