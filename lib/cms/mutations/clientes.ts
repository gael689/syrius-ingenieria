"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { subirImagen, limpiarImagenSiFallaElGuardado } from "@/lib/cms/storage";
import { ok, error as errorResultado } from "@/lib/cms/types";
import type { ResultadoAccion } from "@/lib/cms/types";

const clienteSchema = z.object({
  nombre: z.string().trim().min(2, "Escribí el nombre de la empresa."),
  escala: z.coerce.number().min(0.5, "El tamaño mínimo es 0.5.").max(3, "El tamaño máximo es 3."),
});

function leerFormulario(formData: FormData) {
  return clienteSchema.safeParse({
    nombre: formData.get("nombre"),
    escala: formData.get("escala") || "1",
  });
}

/** Sube el logo nuevo si lo eligieron, o conserva el ya guardado. */
async function resolverLogo(
  supabase: Awaited<ReturnType<typeof createClient>>,
  formData: FormData
): Promise<{ ok: true; ruta: string; esNueva: boolean } | { ok: false; error: string }> {
  const archivo = formData.get("logo") as File | null;
  const rutaActual = formData.get("logo_actual") as string | null;

  if (archivo && archivo.size > 0) {
    const subida = await subirImagen(supabase, "clientes", archivo);
    if (!subida.ok) return { ok: false, error: subida.error };
    return { ok: true, ruta: subida.ruta, esNueva: true };
  }

  if (rutaActual) return { ok: true, ruta: rutaActual, esNueva: false };

  return { ok: false, error: "Subí el logo de la empresa." };
}

export async function crearCliente(
  _prevState: ResultadoAccion | null,
  formData: FormData
): Promise<ResultadoAccion> {
  const parsed = leerFormulario(formData);
  if (!parsed.success) {
    return errorResultado(parsed.error.issues[0].message);
  }

  const supabase = await createClient();

  const logo = await resolverLogo(supabase, formData);
  if (!logo.ok) return errorResultado(logo.error, "logo");

  const invertir = formData.get("invertir") === "on";

  const { data: ultimo } = await supabase
    .from("clientes")
    .select("orden")
    .order("orden", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error: insertError } = await supabase.from("clientes").insert({
    nombre: parsed.data.nombre,
    logo: logo.ruta,
    invertir,
    escala: parsed.data.escala,
    orden: (ultimo?.orden ?? 0) + 1,
    publicado: false,
  });

  if (insertError) {
    if (logo.esNueva) await limpiarImagenSiFallaElGuardado(supabase, logo.ruta);
    return errorResultado("No se pudo guardar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/clientes");
  redirect("/admin/clientes?exito=creado");
}

export async function actualizarCliente(
  id: string,
  _prevState: ResultadoAccion | null,
  formData: FormData
): Promise<ResultadoAccion> {
  const parsed = leerFormulario(formData);
  if (!parsed.success) {
    return errorResultado(parsed.error.issues[0].message);
  }

  const supabase = await createClient();

  const logo = await resolverLogo(supabase, formData);
  if (!logo.ok) return errorResultado(logo.error, "logo");

  const invertir = formData.get("invertir") === "on";

  const { error: updateError } = await supabase
    .from("clientes")
    .update({
      nombre: parsed.data.nombre,
      logo: logo.ruta,
      invertir,
      escala: parsed.data.escala,
    })
    .eq("id", id);

  if (updateError) {
    if (logo.esNueva) await limpiarImagenSiFallaElGuardado(supabase, logo.ruta);
    return errorResultado("No se pudo guardar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/clientes");
  redirect("/admin/clientes?exito=editado");
}

export async function eliminarCliente(id: string): Promise<ResultadoAccion> {
  const supabase = await createClient();
  const { error: deleteError } = await supabase.from("clientes").delete().eq("id", id);

  if (deleteError) {
    return errorResultado("No se pudo eliminar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/clientes");
  return ok(undefined);
}

export async function alternarPublicadoCliente(
  id: string,
  publicado: boolean
): Promise<ResultadoAccion> {
  const supabase = await createClient();
  const { error: updateError } = await supabase
    .from("clientes")
    .update({ publicado })
    .eq("id", id);

  if (updateError) {
    return errorResultado("No se pudo actualizar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/clientes");
  return ok(undefined);
}

export async function moverCliente(
  id: string,
  direccion: "arriba" | "abajo"
): Promise<ResultadoAccion> {
  const supabase = await createClient();

  const { data: items, error: listError } = await supabase
    .from("clientes")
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
    supabase.from("clientes").update({ orden: vecino.orden }).eq("id", actual.id),
    supabase.from("clientes").update({ orden: actual.orden }).eq("id", vecino.id),
  ]);

  if (e1 || e2) {
    return errorResultado("No se pudo reordenar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/clientes");
  return ok(undefined);
}
