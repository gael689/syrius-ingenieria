import { z } from "zod";
import { TIPOS_EVENTO } from "@/lib/analitica/eventos";
import { createStaticClient } from "@/lib/supabase/static";

const esquema = z.object({
  tipo: z.enum(TIPOS_EVENTO),
  ruta: z.string().startsWith("/").max(200),
  sesion: z.uuid(),
  origen: z.string().max(100).optional(),
});

const BOTS = /bot|crawl|spider|slurp|headless|lighthouse|preview|externalhit/i;

function dispositivoDe(userAgent: string) {
  if (/ipad|tablet/i.test(userAgent)) return "tablet";
  return /mobi|android/i.test(userAgent) ? "celular" : "computadora";
}

const vacio = (status = 204) => new Response(null, { status });

/** Recibe los eventos de `lib/analitica/registrar.ts` y los guarda en Supabase. */
export async function POST(request: Request) {
  // Las previews y el desarrollo local usan la misma base: no ensuciar los números.
  if (process.env.NODE_ENV !== "production" || process.env.VERCEL_ENV === "preview") return vacio();
  if (request.headers.get("sec-fetch-site") !== "same-origin") return vacio(403);

  const userAgent = request.headers.get("user-agent") ?? "";
  if (!userAgent || BOTS.test(userAgent)) return vacio();

  const parsed = esquema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return vacio(400);

  const { error } = await createStaticClient()
    .from("eventos")
    .insert({ ...parsed.data, dispositivo: dispositivoDe(userAgent) });
  if (error) {
    console.error("No se pudo guardar el evento de analítica:", error.message);
    return vacio(500);
  }
  return vacio();
}
