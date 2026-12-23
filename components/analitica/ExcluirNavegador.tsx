"use client";

import { useEffect } from "react";
import { CLAVE_NO_MEDIR } from "@/lib/analitica/eventos";

/** Quien entra al panel deja de contar como visita en este navegador. */
export function ExcluirNavegador() {
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_NO_MEDIR, "1");
    } catch {
      // Almacenamiento bloqueado: a lo sumo se cuentan sus visitas.
    }
  }, []);

  return null;
}
