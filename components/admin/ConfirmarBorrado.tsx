"use client";

import { useState, useTransition } from "react";
import { BotonAdmin } from "@/components/admin/BotonAdmin";
import type { ResultadoAccion } from "@/lib/cms/types";

type ConfirmarBorradoProps = {
  nombre: string;
  /** Qué se rompe si lo borran, en una frase concreta — no "esta acción no se puede deshacer" solo. */
  consecuencia: string;
  accion: () => Promise<ResultadoAccion>;
};

/**
 * Botón "Eliminar" que abre un paso de confirmación explicando exactamente
 * qué se va a borrar y qué deja de funcionar. Nunca borra directo al primer
 * clic. Ver plan 6.1.
 */
export function ConfirmarBorrado({ nombre, consecuencia, accion }: ConfirmarBorradoProps) {
  const [abierto, setAbierto] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [enviando, startTransition] = useTransition();

  function confirmar() {
    setError(null);
    startTransition(async () => {
      const resultado = await accion();
      if (!resultado.ok) {
        setError(resultado.error);
        return;
      }
      setAbierto(false);
    });
  }

  return (
    <>
      <BotonAdmin variant="peligro" type="button" onClick={() => setAbierto(true)}>
        Eliminar
      </BotonAdmin>

      {abierto ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirmar-borrado-titulo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-900/60 p-4"
        >
          <div className="w-full max-w-[32rem] rounded-lg bg-surface p-8 shadow-md">
            <h2 id="confirmar-borrado-titulo" className="text-2xl font-bold text-text">
              ¿Eliminar &quot;{nombre}&quot;?
            </h2>
            <p className="mt-4 text-lg text-text-muted">{consecuencia}</p>
            <p className="mt-2 text-lg font-semibold text-error">Esto no se puede deshacer.</p>

            {error ? (
              <p role="alert" className="mt-4 text-base font-medium text-error">
                {error}
              </p>
            ) : null}

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <BotonAdmin
                variant="ghost"
                type="button"
                onClick={() => setAbierto(false)}
                disabled={enviando}
              >
                Cancelar
              </BotonAdmin>
              <BotonAdmin
                variant="peligro"
                type="button"
                onClick={confirmar}
                disabled={enviando}
              >
                {enviando ? "Eliminando…" : "Sí, eliminar"}
              </BotonAdmin>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
