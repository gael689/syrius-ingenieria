import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import type { Servicio } from "@/lib/cms/types";
import type { Database } from "@/lib/cms/database.types";

/** Todos los servicios, ordenados. Para el panel: incluye ocultos. Acepta un cliente propio (sitio público estático). */
export async function getServicios(supabase?: SupabaseClient<Database>): Promise<Servicio[]> {
  const cliente = supabase ?? (await createClient());
  const { data, error } = await cliente
    .from("servicios")
    .select("*")
    .order("orden", { ascending: true });

  if (error) throw new Error(error.message);
  return data;
}

/** Un servicio por id, para el formulario de edición. */
export async function getServicioPorId(id: string): Promise<Servicio | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("servicios")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}
