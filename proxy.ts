import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

/**
 * Proxy (ex-Middleware) de la app. `matcher` lo limita a `/admin/**`: el
 * sitio público nunca ejecuta código de Supabase, así que sigue funcionando
 * igual aunque no existan las credenciales todavía.
 */
export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: ["/admin/:path*"],
};
