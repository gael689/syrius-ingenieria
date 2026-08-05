"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { generarSlug } from "@/lib/cms/slug";
import { subirImagen, limpiarImagenSiFallaElGuardado } from "@/lib/cms/storage";
import { ok, error as errorResultado } from "@/lib/cms/types";
import type { ResultadoAccion } from "@/lib/cms/types";

const destacadoSchema = z.object({
  nombre: z.string().trim().min(2, "Escribí el nombre del producto."),
  descripcion: z
    .string()
    .trim()
    .min(10, "La descripción es muy corta (mínimo 10 caracteres)."),
});

function leerFormulario(formData: FormData) {
  return destacadoSchema.safeParse({
    nombre: formData.get("nombre"),
    descripcion: formData.get("descripcion"),
  });
}

async function generarSlugUnico(
  supabase: Awaited<ReturnType<typeof createClient>>,
  nombre: string,
  idAExcluir?: string
): Promise<string> {
  const base = generarSlug(nombre) || "producto";
  let slug = base;
  let sufijo = 2;

  for (;;) {
    let consulta = supabase.from("productos_destacados").select("id").eq("slug", slug);
    if (idAExcluir) consulta = consulta.neq("id", idAExcluir);
    const { data } = await consulta.maybeSingle();
    if (!data) return slug;
    slug = `${base}-${sufijo}`;
    sufijo += 1;
  }
}

/** Sube la imagen nueva si la eligieron, o conserva la ya guardada. */
async function resolverImagen(
  supabase: Awaited<ReturnType<typeof createClient>>,
  formData: FormData
): Promise<{ ok: true; ruta: string; esNueva: boolean } | { ok: false; error: string }> {
  const archivo = formData.get("imagen") as File | null;
  const rutaActual = formData.get("imagen_actual") as string | null;

  if (archivo && archivo.size > 0) {
    const subida = await subirImagen(supabase, "destacados", archivo);
    if (!subida.ok) return { ok: false, error: subida.error };
    return { ok: true, ruta: subida.ruta, esNueva: true };
  }

  if (rutaActual) return { ok: true, ruta: rutaActual, esNueva: false };

  return { ok: false, error: "Subí una foto del producto." };
}

export async function crearDestacado(
  _prevState: ResultadoAccion | null,
  formData: FormData
): Promise<ResultadoAccion> {
  const parsed = leerFormulario(formData);
  if (!parsed.success) {
    return errorResultado(parsed.error.issues[0].message);
  }

  const supabase = await createClient();

  const imagen = await resolverImagen(supabase, formData);
  if (!imagen.ok) return errorResultado(imagen.error, "imagen");

  const slug = await generarSlugUnico(supabase, parsed.data.nombre);

  const { data: ultimo } = await supabase
    .from("productos_destacados")
    .select("orden")
    .order("orden", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error: insertError } = await supabase.from("productos_destacados").insert({
    slug,
    nombre: parsed.data.nombre,
    descripcion: parsed.data.descripcion,
    imagen: imagen.ruta,
    orden: (ultimo?.orden ?? 0) + 1,
    publicado: false,
  });

  if (insertError) {
    if (imagen.esNueva) await limpiarImagenSiFallaElGuardado(supabase, imagen.ruta);
    return errorResultado("No se pudo guardar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/destacados");
  redirect("/admin/destacados?exito=creado");
}

export async function actualizarDestacado(
  id: string,
  _prevState: ResultadoAccion | null,
  formData: FormData
): Promise<ResultadoAccion> {
  const parsed = leerFormulario(formData);
  if (!parsed.success) {
    return errorResultado(parsed.error.issues[0].message);
  }

  const supabase = await createClient();

  const imagen = await resolverImagen(supabase, formData);
  if (!imagen.ok) return errorResultado(imagen.error, "imagen");

  const { error: updateError } = await supabase
    .from("productos_destacados")
    .update({
      nombre: parsed.data.nombre,
      descripcion: parsed.data.descripcion,
      imagen: imagen.ruta,
    })
    .eq("id", id);

  if (updateError) {
    if (imagen.esNueva) await limpiarImagenSiFallaElGuardado(supabase, imagen.ruta);
    return errorResultado("No se pudo guardar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/destacados");
  redirect("/admin/destacados?exito=editado");
}

export async function eliminarDestacado(id: string): Promise<ResultadoAccion> {
  const supabase = await createClient();
  const { error: deleteError } = await supabase
    .from("productos_destacados")
    .delete()
    .eq("id", id);

  if (deleteError) {
    return errorResultado("No se pudo eliminar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/destacados");
  return ok(undefined);
}

export async function alternarPublicadoDestacado(
  id: string,
  publicado: boolean
): Promise<ResultadoAccion> {
  const supabase = await createClient();
  const { error: updateError } = await supabase
    .from("productos_destacados")
    .update({ publicado })
    .eq("id", id);

  if (updateError) {
    return errorResultado("No se pudo actualizar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/destacados");
  return ok(undefined);
}

export async function moverDestacado(
  id: string,
  direccion: "arriba" | "abajo"
): Promise<ResultadoAccion> {
  const supabase = await createClient();

  const { data: items, error: listError } = await supabase
    .from("productos_destacados")
    .select("id, orden")
    .order("orden", { ascending: true });

  if (listError || !items) {
    return errorResultado("No se pudo reordenar. Probá de nuevo en unos segundos.");
  }

  const indice = items.findIndex((i) => i.id === id);
  const indiceVecino = direccion === "arriba" ? indice - 1 : indice + 1;
  if (indice === -1 || indiceVecino < 0 || indiceVecino >= items.length) {
    return ok(undefined);
  }

  const actual = items[indice];
  const vecino = items[indiceVecino];

  const [{ error: e1 }, { error: e2 }] = await Promise.all([
    supabase.from("productos_destacados").update({ orden: vecino.orden }).eq("id", actual.id),
    supabase.from("productos_destacados").update({ orden: actual.orden }).eq("id", vecino.id),
  ]);

  if (e1 || e2) {
    return errorResultado("No se pudo reordenar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/destacados");
  return ok(undefined);
}
