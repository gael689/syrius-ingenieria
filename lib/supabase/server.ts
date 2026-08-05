import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import type { Database } from "@/lib/cms/database.types";
import { getSupabaseEnv } from "@/lib/supabase/env";

/**
 * Cliente de Supabase para Server Components, Server Actions y Route
 * Handlers del panel. Lee/escribe la sesión por cookies — `setAll` puede
 * fallar si se llama desde un Server Component puro (no puede escribir
 * cookies); se ignora ahí porque `proxy.ts` ya se encarga de refrescar la
 * sesión en cada request a `/admin`.
 */
export async function createClient() {
  const { url, anonKey } = getSupabaseEnv();
  const cookieStore = await cookies();

  return createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Llamado desde un Server Component: proxy.ts refresca la sesión.
        }
      },
    },
  });
}
