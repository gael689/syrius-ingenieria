"use client";

import { useState, useTransition } from "react";
import type { ResultadoAccion } from "@/lib/cms/types";

type ControlesOrdenProps = {
  id: string;
  esPrimero: boolean;
  esUltimo: boolean;
  /** Server Action del módulo correspondiente — cada módulo reordena su propia tabla. */
  accion: (id: string, direccion: "arriba" | "abajo") => Promise<ResultadoAccion>;
};

/**
 * Subir/bajar posición — más confiable que arrastrar y sin dependencias
 * nuevas (ver plan 6.2). El servidor solo intercambia dos números, así que
 * el reordenamiento se ve reflejado casi al instante.
 */
export function ControlesOrden({ id, esPrimero, esUltimo, accion }: ControlesOrdenProps) {
  const [enviando, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function mover(direccion: "arriba" | "abajo") {
    setErrorMsg(null);
    startTransition(async () => {
      const resultado = await accion(id, direccion);
      if (!resultado.ok) setErrorMsg(resultado.error);
    });
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <div className="flex gap-1">
        <button
          type="button"
          onClick={() => mover("arriba")}
          disabled={esPrimero || enviando}
          aria-label="Subir posición"
          className="grid h-12 w-12 place-items-center rounded-md border-2 border-border text-text hover:bg-primary-50 hover:text-primary disabled:pointer-events-none disabled:opacity-40"
        >
          ▲
        </button>
        <button
          type="button"
          onClick={() => mover("abajo")}
          disabled={esUltimo || enviando}
          aria-label="Bajar posición"
          className="grid h-12 w-12 place-items-center rounded-md border-2 border-border text-text hover:bg-primary-50 hover:text-primary disabled:pointer-events-none disabled:opacity-40"
        >
          ▼
        </button>
      </div>
      {errorMsg ? <p className="text-base text-error">{errorMsg}</p> : null}
    </div>
  );
}
