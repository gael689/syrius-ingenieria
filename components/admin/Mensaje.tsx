import Link from "next/link";

const textos: Record<string, string> = {
  creado: "Guardado. Ya está online (si lo dejaste visible) o listo para revisar antes de publicar.",
  editado: "Los cambios ya están guardados.",
  eliminado: "Se eliminó correctamente.",
};

/** Banner de éxito tras crear/editar/eliminar, leído de `?exito=` en la URL. Se puede cerrar sin JS (navega a la misma página sin el parámetro). */
export function Mensaje({ tipo, cerrarHref }: { tipo?: string; cerrarHref: string }) {
  if (!tipo || !textos[tipo]) return null;

  return (
    <div className="mb-6 flex items-center justify-between gap-4 rounded-md border-2 border-success bg-success-50 px-5 py-4">
      <p className="text-lg font-medium text-success">{textos[tipo]}</p>
      <Link
        href={cerrarHref}
        className="text-base font-semibold text-success underline underline-offset-2"
      >
        Cerrar
      </Link>
    </div>
  );
}
