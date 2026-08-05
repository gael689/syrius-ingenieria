"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { generarSlug, esSlugValido } from "@/lib/cms/slug";
import { ok, error as errorResultado } from "@/lib/cms/types";
import type { ResultadoAccion } from "@/lib/cms/types";

const servicioSchema = z.object({
  titulo: z.string().trim().min(3, "El título tiene que tener al menos 3 letras."),
  slug: z.string().trim().min(1, "Falta la dirección de la página."),
  texto: z
    .string()
    .trim()
    .min(20, "El texto principal es muy corto (mínimo 20 caracteres)."),
  bullets: z.string().trim().min(1, "Cargá al menos un punto en \"Qué incluye\"."),
});

function parseBullets(texto: string): string[] {
  return texto
    .split("\n")
    .map((linea) => linea.trim())
    .filter(Boolean);
}

function leerFormulario(formData: FormData) {
  return servicioSchema.safeParse({
    titulo: formData.get("titulo"),
    slug: formData.get("slug"),
    texto: formData.get("texto"),
    bullets: formData.get("bullets"),
  });
}

/** true si el error de Postgres es "violación de restricción única" (23505). */
function esErrorDeDuplicado(error: { code?: string } | null): boolean {
  return error?.code === "23505";
}

export async function crearServicio(
  _prevState: ResultadoAccion | null,
  formData: FormData
): Promise<ResultadoAccion> {
  const parsed = leerFormulario(formData);
  if (!parsed.success) {
    return errorResultado(parsed.error.issues[0].message);
  }

  const slug = generarSlug(parsed.data.slug);
  if (!esSlugValido(slug)) {
    return errorResultado(
      "La dirección de la página quedó vacía. Escribí un título con letras o números.",
      "slug"
    );
  }

  const supabase = await createClient();

  const { data: ultimo } = await supabase
    .from("servicios")
    .select("orden")
    .order("orden", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error: insertError } = await supabase.from("servicios").insert({
    slug,
    titulo: parsed.data.titulo,
    texto: parsed.data.texto,
    bullets: parseBullets(parsed.data.bullets),
    orden: (ultimo?.orden ?? 0) + 1,
    publicado: false,
  });

  if (insertError) {
    if (esErrorDeDuplicado(insertError)) {
      return errorResultado(
        `Ya existe un servicio con la dirección "${slug}". Cambiá el título o escribí otra dirección.`,
        "slug"
      );
    }
    return errorResultado("No se pudo guardar el servicio. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/servicios");
  redirect("/admin/servicios?exito=creado");
}

export async function actualizarServicio(
  id: string,
  _prevState: ResultadoAccion | null,
  formData: FormData
): Promise<ResultadoAccion> {
  const parsed = leerFormulario(formData);
  if (!parsed.success) {
    return errorResultado(parsed.error.issues[0].message);
  }

  const slug = generarSlug(parsed.data.slug);
  if (!esSlugValido(slug)) {
    return errorResultado(
      "La dirección de la página quedó vacía. Escribí un título con letras o números.",
      "slug"
    );
  }

  const supabase = await createClient();

  const { error: updateError } = await supabase
    .from("servicios")
    .update({
      slug,
      titulo: parsed.data.titulo,
      texto: parsed.data.texto,
      bullets: parseBullets(parsed.data.bullets),
    })
    .eq("id", id);

  if (updateError) {
    if (esErrorDeDuplicado(updateError)) {
      return errorResultado(
        `Ya existe otro servicio con la dirección "${slug}". Escribí otra dirección.`,
        "slug"
      );
    }
    return errorResultado("No se pudo guardar el servicio. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/servicios");
  redirect("/admin/servicios?exito=editado");
}

export async function eliminarServicio(id: string): Promise<ResultadoAccion> {
  const supabase = await createClient();
  const { error: deleteError } = await supabase.from("servicios").delete().eq("id", id);

  if (deleteError) {
    return errorResultado("No se pudo eliminar el servicio. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/servicios");
  return ok(undefined);
}

export async function alternarPublicado(
  id: string,
  publicado: boolean
): Promise<ResultadoAccion> {
  const supabase = await createClient();
  const { error: updateError } = await supabase
    .from("servicios")
    .update({ publicado })
    .eq("id", id);

  if (updateError) {
    return errorResultado("No se pudo actualizar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/servicios");
  return ok(undefined);
}

export async function moverServicio(
  id: string,
  direccion: "arriba" | "abajo"
): Promise<ResultadoAccion> {
  const supabase = await createClient();

  const { data: servicios, error: listError } = await supabase
    .from("servicios")
    .select("id, orden")
    .order("orden", { ascending: true });

  if (listError || !servicios) {
    return errorResultado("No se pudo reordenar. Probá de nuevo en unos segundos.");
  }

  const indice = servicios.findIndex((s) => s.id === id);
  const indiceVecino = direccion === "arriba" ? indice - 1 : indice + 1;
  if (indice === -1 || indiceVecino < 0 || indiceVecino >= servicios.length) {
    return ok(undefined); // ya está en la punta, no hay nada para mover
  }

  const actual = servicios[indice];
  const vecino = servicios[indiceVecino];

  const [{ error: e1 }, { error: e2 }] = await Promise.all([
    supabase.from("servicios").update({ orden: vecino.orden }).eq("id", actual.id),
    supabase.from("servicios").update({ orden: actual.orden }).eq("id", vecino.id),
  ]);

  if (e1 || e2) {
    return errorResultado("No se pudo reordenar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/servicios");
  return ok(undefined);
}
