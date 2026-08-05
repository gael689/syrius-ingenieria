import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import type { Cliente } from "@/lib/cms/types";
import type { Database } from "@/lib/cms/database.types";

export async function getClientes(supabase?: SupabaseClient<Database>): Promise<Cliente[]> {
  const cliente = supabase ?? (await createClient());
  const { data, error } = await cliente
    .from("clientes")
    .select("*")
    .order("orden", { ascending: true });

  if (error) throw new Error(error.message);
  return data;
}

export async function getClientePorId(id: string): Promise<Cliente | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("clientes")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}
