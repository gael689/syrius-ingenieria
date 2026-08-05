import { BotonAdmin } from "@/components/admin/BotonAdmin";
import { EstadoPublicado } from "@/components/admin/EstadoPublicado";
import { ControlesOrden } from "@/components/admin/ControlesOrden";
import { ConfirmarBorrado } from "@/components/admin/ConfirmarBorrado";
import type { NodoArbol } from "@/lib/cms/categorias";
import {
  eliminarCategoria,
  alternarPublicadoCategoria,
  moverCategoria,
} from "@/lib/cms/mutations/categorias";

function contarDescendientes(nodo: NodoArbol): number {
  return nodo.hijos.reduce((total, hijo) => total + 1 + contarDescendientes(hijo), 0);
}

function FilaCategoria({ nodo, esPrimero, esUltimo }: { nodo: NodoArbol; esPrimero: boolean; esUltimo: boolean }) {
  const cantidadDescendientes = contarDescendientes(nodo);

  return (
    <div className="flex flex-col gap-4 rounded-lg border-2 border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <ControlesOrden id={nodo.id} esPrimero={esPrimero} esUltimo={esUltimo} accion={moverCategoria} />
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-2xl font-semibold text-text">{nodo.nombre}</p>
            <span
              className={`rounded-full px-3 py-1 text-[0.8125rem] font-semibold ${
                nodo.tipo === "rama"
                  ? "bg-primary-50 text-primary"
                  : "bg-bg-subtle text-text-muted"
              }`}
            >
              {nodo.tipo === "rama" ? "Sección" : "Página de producto"}
            </span>
          </div>
          <p className="mt-1 max-w-xl truncate text-base text-text-muted">/productos/{nodo.ruta}</p>
          <div className="mt-3">
            <EstadoPublicado
              id={nodo.id}
              publicadoInicial={nodo.publicado}
              accion={alternarPublicadoCategoria}
            />
          </div>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap gap-3">
        {nodo.tipo === "rama" ? (
          <BotonAdmin href={`/admin/productos/nuevo?padre=${nodo.id}`} variant="secondary">
            Agregar adentro
          </BotonAdmin>
        ) : null}
        <BotonAdmin href={`/admin/productos/${nodo.id}`} variant="secondary">
          Editar
        </BotonAdmin>
        <ConfirmarBorrado
          nombre={nodo.nombre}
          consecuencia={
            cantidadDescendientes > 0
              ? `"${nodo.nombre}" tiene ${cantidadDescendientes} ${
                  cantidadDescendientes === 1 ? "subcategoría" : "subcategorías"
                } adentro. Primero tenés que moverlas o eliminarlas — recién ahí vas a poder eliminar esta.`
              : `La página /productos/${nodo.ruta} va a dejar de existir y desaparece del menú.`
          }
          accion={eliminarCategoria.bind(null, nodo.id)}
        />
      </div>
    </div>
  );
}

export function ArbolCategorias({ nodos }: { nodos: NodoArbol[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {nodos.map((nodo, i) => (
        <li key={nodo.id}>
          <FilaCategoria nodo={nodo} esPrimero={i === 0} esUltimo={i === nodos.length - 1} />
          {nodo.hijos.length > 0 ? (
            <div className="ml-6 mt-4 border-l-2 border-border pl-6 md:ml-10 md:pl-8">
              <ArbolCategorias nodos={nodo.hijos} />
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
