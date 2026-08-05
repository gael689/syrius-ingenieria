import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import type { ProductoDestacado } from "@/lib/cms/types";
import type { Database } from "@/lib/cms/database.types";

export async function getDestacados(supabase?: SupabaseClient<Database>): Promise<ProductoDestacado[]> {
  const cliente = supabase ?? (await createClient());
  const { data, error } = await cliente
    .from("productos_destacados")
    .select("*")
    .order("orden", { ascending: true });

  if (error) throw new Error(error.message);
  return data;
}

export async function getDestacadoPorId(id: string): Promise<ProductoDestacado | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("productos_destacados")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}
