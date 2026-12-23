import { createClient } from "@/lib/supabase/server";
import type { TipoEvento } from "@/lib/analitica/eventos";

export type FilaAnalitica = { nombre: string; visitas: number; contactos: number };
export type DiaAnalitica = { dia: string; visitas: number; contactos: number };

export type ResumenAnalitica = {
  visitas: number;
  paginas_vistas: number;
  visitas_con_contacto: number;
  por_tipo: Partial<Record<TipoEvento, number>>;
  por_dia: DiaAnalitica[];
  paginas: FilaAnalitica[];
  origenes: FilaAnalitica[];
  dispositivos: FilaAnalitica[];
};

/** Resumen de los últimos `dias`, o null si no se pudo leer (ej. falta la migración 0003). */
export async function getResumenAnalitica(dias: number): Promise<ResumenAnalitica | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("resumen_analitica", { p_dias: dias });
  if (error) {
    console.error("No se pudo leer la analítica:", error.message);
    return null;
  }
  return data as unknown as ResumenAnalitica;
}
