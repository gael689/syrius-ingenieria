import type { Metadata } from "next";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { BotonAdmin } from "@/components/admin/BotonAdmin";
import { Mensaje } from "@/components/admin/Mensaje";
import { EstadoPublicado } from "@/components/admin/EstadoPublicado";
import { ControlesOrden } from "@/components/admin/ControlesOrden";
import { ConfirmarBorrado } from "@/components/admin/ConfirmarBorrado";
import { getLinkedInPosts } from "@/lib/cms/linkedin";
import {
  eliminarLinkedIn,
  alternarPublicadoLinkedIn,
  moverLinkedIn,
} from "@/lib/cms/mutations/linkedin";

export const metadata: Metadata = { title: "LinkedIn" };

export default async function AdminLinkedInPage({
  searchParams,
}: {
  searchParams: Promise<{ exito?: string }>;
}) {
  const { exito } = await searchParams;
  const posts = await getLinkedInPosts();

  return (
    <div>
      <EncabezadoPantalla
        titulo="LinkedIn"
        explicacion='Estas publicaciones son las que se ven embebidas al final de la página de Inicio, en "Novedades en LinkedIn".'
        verEnElSitioHref="/#novedades-en-linkedin"
        acciones={<BotonAdmin href="/admin/linkedin/nuevo">Agregar publicación</BotonAdmin>}
      />

      <Mensaje tipo={exito} cerrarHref="/admin/linkedin" />

      {posts.length === 0 ? (
        <div className="rounded-lg border-2 border-dashed border-border bg-surface p-10 text-center">
          <p className="text-2xl font-semibold text-text">Todavía no cargaste ninguna publicación</p>
          <p className="mx-auto mt-2 max-w-md text-lg text-text-muted">
            Pegá el link de una publicación de LinkedIn y aparece embebida al final de la página
            de Inicio.
          </p>
          <div className="mt-6">
            <BotonAdmin href="/admin/linkedin/nuevo">Agregar la primera</BotonAdmin>
          </div>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {posts.map((p, i) => (
            <li
              key={p.id}
              className="flex flex-col gap-4 rounded-lg border-2 border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <ControlesOrden
                  id={p.id}
                  esPrimero={i === 0}
                  esUltimo={i === posts.length - 1}
                  accion={moverLinkedIn}
                />
                <div>
                  <p className="max-w-xl truncate text-lg font-medium text-text">{p.url_post}</p>
                  <div className="mt-3">
                    <EstadoPublicado
                      id={p.id}
                      publicadoInicial={p.publicado}
                      accion={alternarPublicadoLinkedIn}
                    />
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 gap-3">
                <BotonAdmin href={`/admin/linkedin/${p.id}`} variant="secondary">
                  Editar
                </BotonAdmin>
                <ConfirmarBorrado
                  nombre="esta publicación"
                  consecuencia="Deja de mostrarse al final de la página de Inicio."
                  accion={eliminarLinkedIn.bind(null, p.id)}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
