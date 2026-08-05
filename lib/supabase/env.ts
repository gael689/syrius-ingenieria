/**
 * Lee las credenciales de Supabase de las variables de entorno. Hasta que
 * exista la cuenta y se carguen en `.env.local` / Vercel, cualquier intento
 * de usar el panel (`/admin`) muestra este error en vez de una excepción
 * críptica — el resto del sitio no depende de estas variables para nada.
 */
export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "El panel todavía no está conectado a Supabase: faltan NEXT_PUBLIC_SUPABASE_URL y/o NEXT_PUBLIC_SUPABASE_ANON_KEY. Ver docs/plan-panel-admin.md, punto 10."
    );
  }

  return { url, anonKey };
}
