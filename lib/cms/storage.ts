import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/cms/database.types";
import { getSupabaseEnv } from "@/lib/supabase/env";

const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
const TAMANO_MAXIMO_BYTES = 5 * 1024 * 1024; // 5 MB

export type ResultadoSubida = { ok: true; ruta: string } | { ok: false; error: string };

function extensionDe(nombreArchivo: string): string {
  const partes = nombreArchivo.split(".");
  return partes.length > 1 ? (partes.pop() as string).toLowerCase() : "jpg";
}

/**
 * Sube un archivo al bucket "media" bajo una carpeta del módulo que lo usa.
 * Se llama SOLO dentro de un Server Action, en el mismo paso que guarda el
 * registro — nunca antes (ver docs/plan-panel-admin.md punto 7.1, "cero
 * archivos huérfanos"). Devuelve la ruta relativa (ej. "destacados/uuid.jpg"),
 * que es lo que se guarda en la base; `urlDeImagen()` la convierte en una URL
 * mostrable.
 */
export async function subirImagen(
  supabase: SupabaseClient<Database>,
  carpeta: "destacados" | "clientes" | "productos" | "servicios",
  archivo: File
): Promise<ResultadoSubida> {
  if (!archivo || archivo.size === 0) {
    return { ok: false, error: "No se recibió ninguna imagen." };
  }
  if (!TIPOS_PERMITIDOS.includes(archivo.type)) {
    return { ok: false, error: "Formato no admitido. Subí una imagen JPG, PNG, WEBP o SVG." };
  }
  if (archivo.size > TAMANO_MAXIMO_BYTES) {
    return { ok: false, error: "La imagen pesa demasiado (máximo 5 MB)." };
  }

  const ruta = `${carpeta}/${crypto.randomUUID()}.${extensionDe(archivo.name)}`;
  const { error } = await supabase.storage.from("media").upload(ruta, archivo, {
    contentType: archivo.type,
    upsert: false,
  });

  if (error) {
    return { ok: false, error: "No se pudo subir la imagen. Probá de nuevo en unos segundos." };
  }
  return { ok: true, ruta };
}

/**
 * Compensación cuando la subida salió bien pero el guardado del registro
 * falló después: no queda nada huérfano en Storage. Ver plan 7.1.
 */
export async function limpiarImagenSiFallaElGuardado(
  supabase: SupabaseClient<Database>,
  ruta: string
) {
  await supabase.storage.from("media").remove([ruta]);
}

/**
 * Convierte lo guardado en la base en una URL que `<Image>` puede mostrar:
 * rutas que empiezan con "/" son locales (en /public, no se tocan); el
 * resto son objetos del bucket "media".
 */
export function urlDeImagen(ruta: string): string {
  if (ruta.startsWith("/") || ruta.startsWith("http://") || ruta.startsWith("https://")) {
    return ruta;
  }
  const { url } = getSupabaseEnv();
  return `${url}/storage/v1/object/public/media/${ruta}`;
}
