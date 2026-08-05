"use client";

import { useState, useTransition } from "react";
import type { ResultadoAccion } from "@/lib/cms/types";

type EstadoPublicadoProps = {
  id: string;
  publicadoInicial: boolean;
  /** Server Action del módulo correspondiente (servicios/destacados/clientes/linkedin/categorías) — cada módulo tiene la suya, apunta a su propia tabla. */
  accion: (id: string, publicado: boolean) => Promise<ResultadoAccion>;
};

/**
 * Toggle "Visible en el sitio / Oculto". Responde al instante (estado
 * optimista) y confirma después contra la base; si falla, vuelve atrás y
 * avisa. Ver plan 6.1 — nunca se queda mirando una pantalla en blanco.
 */
export function EstadoPublicado({ id, publicadoInicial, accion }: EstadoPublicadoProps) {
  const [publicado, setPublicado] = useState(publicadoInicial);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  function alternar() {
    const nuevoValor = !publicado;
    setPublicado(nuevoValor);
    setErrorMsg(null);
    startTransition(async () => {
      const resultado = await accion(id, nuevoValor);
      if (!resultado.ok) {
        setPublicado(!nuevoValor);
        setErrorMsg(resultado.error);
      }
    });
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={alternar}
        aria-pressed={publicado}
        className={`flex min-h-12 items-center gap-2 rounded-full border-2 px-4 text-base font-semibold transition-colors ${
          publicado
            ? "border-success bg-success-50 text-success"
            : "border-border bg-bg-subtle text-text-muted"
        }`}
      >
        <span
          className={`h-3 w-3 rounded-full ${publicado ? "bg-success" : "bg-text-muted"}`}
          aria-hidden="true"
        />
        {publicado ? "Visible en el sitio" : "Oculto"}
      </button>
      {errorMsg ? <p className="text-base text-error">{errorMsg}</p> : null}
    </div>
  );
}
