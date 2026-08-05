"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { normalizarLinkedIn } from "@/lib/linkedin";
import { ok, error as errorResultado } from "@/lib/cms/types";
import type { ResultadoAccion } from "@/lib/cms/types";

const linkedinSchema = z.object({
  link: z.string().trim().min(1, "Pegá el link de la publicación."),
  titulo: z.string().trim().optional(),
});

function leerFormulario(formData: FormData) {
  return linkedinSchema.safeParse({
    link: formData.get("link"),
    titulo: formData.get("titulo") || undefined,
  });
}

export async function crearLinkedIn(
  _prevState: ResultadoAccion | null,
  formData: FormData
): Promise<ResultadoAccion> {
  const parsed = leerFormulario(formData);
  if (!parsed.success) {
    return errorResultado(parsed.error.issues[0].message, "link");
  }

  const normalizado = normalizarLinkedIn(parsed.data.link);
  if (!normalizado.ok) {
    return errorResultado(normalizado.error, "link");
  }

  const supabase = await createClient();

  const { data: ultimo } = await supabase
    .from("linkedin_posts")
    .select("orden")
    .order("orden", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error: insertError } = await supabase.from("linkedin_posts").insert({
    url_post: parsed.data.link.trim(),
    embed_url: normalizado.embedUrl,
    titulo: parsed.data.titulo || undefined,
    orden: (ultimo?.orden ?? 0) + 1,
    publicado: false,
  });

  if (insertError) {
    return errorResultado("No se pudo guardar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/linkedin");
  redirect("/admin/linkedin?exito=creado");
}

export async function actualizarLinkedIn(
  id: string,
  _prevState: ResultadoAccion | null,
  formData: FormData
): Promise<ResultadoAccion> {
  const parsed = leerFormulario(formData);
  if (!parsed.success) {
    return errorResultado(parsed.error.issues[0].message, "link");
  }

  const normalizado = normalizarLinkedIn(parsed.data.link);
  if (!normalizado.ok) {
    return errorResultado(normalizado.error, "link");
  }

  const supabase = await createClient();
  const { error: updateError } = await supabase
    .from("linkedin_posts")
    .update({
      url_post: parsed.data.link.trim(),
      embed_url: normalizado.embedUrl,
      titulo: parsed.data.titulo || undefined,
    })
    .eq("id", id);

  if (updateError) {
    return errorResultado("No se pudo guardar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/linkedin");
  redirect("/admin/linkedin?exito=editado");
}

export async function eliminarLinkedIn(id: string): Promise<ResultadoAccion> {
  const supabase = await createClient();
  const { error: deleteError } = await supabase.from("linkedin_posts").delete().eq("id", id);

  if (deleteError) {
    return errorResultado("No se pudo eliminar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/linkedin");
  return ok(undefined);
}

export async function alternarPublicadoLinkedIn(
  id: string,
  publicado: boolean
): Promise<ResultadoAccion> {
  const supabase = await createClient();
  const { error: updateError } = await supabase
    .from("linkedin_posts")
    .update({ publicado })
    .eq("id", id);

  if (updateError) {
    return errorResultado("No se pudo actualizar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/linkedin");
  return ok(undefined);
}

export async function moverLinkedIn(
  id: string,
  direccion: "arriba" | "abajo"
): Promise<ResultadoAccion> {
  const supabase = await createClient();

  const { data: posts, error: listError } = await supabase
    .from("linkedin_posts")
    .select("id, orden")
    .order("orden", { ascending: true });

  if (listError || !posts) {
    return errorResultado("No se pudo reordenar. Probá de nuevo en unos segundos.");
  }

  const indice = posts.findIndex((p) => p.id === id);
  const indiceVecino = direccion === "arriba" ? indice - 1 : indice + 1;
  if (indice === -1 || indiceVecino < 0 || indiceVecino >= posts.length) {
    return ok(undefined);
  }

  const actual = posts[indice];
  const vecino = posts[indiceVecino];

  const [{ error: e1 }, { error: e2 }] = await Promise.all([
    supabase.from("linkedin_posts").update({ orden: vecino.orden }).eq("id", actual.id),
    supabase.from("linkedin_posts").update({ orden: actual.orden }).eq("id", vecino.id),
  ]);

  if (e1 || e2) {
    return errorResultado("No se pudo reordenar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/linkedin");
  return ok(undefined);
}
