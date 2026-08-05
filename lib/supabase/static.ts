import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/cms/database.types";
import { getSupabaseEnv } from "@/lib/supabase/env";

/**
 * Cliente de Supabase sin cookies, para el sitio público. A diferencia de
 * `lib/supabase/server.ts` (que llama a `cookies()` para la sesión del
 * panel), este no toca ninguna API dinámica de Next — así las páginas
 * públicas pueden seguir prerenderizándose estáticas (ISR, `revalidate`)
 * en vez de volverse dinámicas por request. Siempre anónimo: RLS ya
 * limita la lectura a filas `publicado = true`.
 */
export function createStaticClient() {
  const { url, anonKey } = getSupabaseEnv();
  return createSupabaseClient<Database>(url, anonKey);
}
