"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { generarSlug } from "@/lib/cms/slug";
import { subirImagen, limpiarImagenSiFallaElGuardado } from "@/lib/cms/storage";
import { ok, error as errorResultado } from "@/lib/cms/types";
import type { ResultadoAccion } from "@/lib/cms/types";

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;

function mensajeDeErrorPostgres(err: { code?: string; message: string }): string {
  if (err.code === "23505") {
    return "Ya existe una categoría con ese nombre en el mismo lugar. Probá con otro nombre.";
  }
  // P0001: excepción de nuestros propios triggers (ya vienen en español, listas para mostrar).
  if (err.code === "P0001") return err.message;
  return "No se pudo guardar. Probá de nuevo en unos segundos.";
}

async function generarSlugUnico(
  supabase: SupabaseServerClient,
  parentId: string | null,
  nombre: string,
  idAExcluir?: string
): Promise<string> {
  const base = generarSlug(nombre) || "categoria";
  let slug = base;
  let sufijo = 2;

  for (;;) {
    let consulta = supabase.from("categorias").select("id").eq("slug", slug);
    consulta = parentId ? consulta.eq("parent_id", parentId) : consulta.is("parent_id", null);
    if (idAExcluir) consulta = consulta.neq("id", idAExcluir);
    const { data } = await consulta.maybeSingle();
    if (!data) return slug;
    slug = `${base}-${sufijo}`;
    sufijo += 1;
  }
}

async function resolverImagen(
  supabase: SupabaseServerClient,
  formData: FormData
): Promise<{ ok: true; ruta: string; esNueva: boolean } | { ok: false; error: string }> {
  const archivo = formData.get("imagen") as File | null;
  const rutaActual = formData.get("imagen_actual") as string | null;

  if (archivo && archivo.size > 0) {
    const subida = await subirImagen(supabase, "productos", archivo);
    if (!subida.ok) return { ok: false, error: subida.error };
    return { ok: true, ruta: subida.ruta, esNueva: true };
  }
  if (rutaActual) return { ok: true, ruta: rutaActual, esNueva: false };
  return { ok: false, error: "Subí una foto para esta categoría." };
}

type CamposLeidos = {
  parentId: string | null;
  tipo: "rama" | "hoja";
  nombre: string;
  resumen: string | null;
  tituloPagina: string;
  lead: string | null;
  imagenAlt: string | null;
  marca: string | null;
  descripcion: string | null;
  catalogoUrl: string | null;
  columnas: 2 | 3;
  ctaTitulo: string | null;
  ctaTexto: string | null;
  seoTitle: string | null;
  seoDesc: string | null;
};

function leerCampos(formData: FormData): CamposLeidos | { error: string; campo?: string } {
  const nombre = String(formData.get("nombre") ?? "").trim();
  if (nombre.length < 2) return { error: "Escribí un nombre.", campo: "nombre" };

  const tipo = formData.get("tipo") === "hoja" ? "hoja" : "rama";
  const parentIdRaw = String(formData.get("parent_id") ?? "").trim();
  const parentId = parentIdRaw || null;

  const resumen = String(formData.get("resumen") ?? "").trim();
  const tituloPagina = String(formData.get("titulo_pagina") ?? "").trim() || nombre;
  const lead = String(formData.get("lead") ?? "").trim();
  const imagenAlt = String(formData.get("imagen_alt") ?? "").trim();

  let marca: string | null = null;
  let descripcion: string | null = null;
  let catalogoUrl: string | null = null;
  let columnas: 2 | 3 = 3;

  if (tipo === "hoja") {
    marca = String(formData.get("marca") ?? "").trim();
    descripcion = String(formData.get("descripcion") ?? "").trim();
    catalogoUrl = String(formData.get("catalogo_url") ?? "").trim();
    if (!marca) return { error: "Escribí la marca (ej. Fisher, Rosemount).", campo: "marca" };
    if (!descripcion) return { error: "Escribí la descripción de la marca.", campo: "descripcion" };
    if (catalogoUrl) {
      try {
        new URL(catalogoUrl);
      } catch {
        return { error: "El link al catálogo no es una URL válida.", campo: "catalogo_url" };
      }
    }
  } else {
    columnas = formData.get("columnas") === "2" ? 2 : 3;
  }

  const ctaTitulo = String(formData.get("cta_titulo") ?? "").trim();
  const ctaTexto = String(formData.get("cta_texto") ?? "").trim();
  const seoTitle = String(formData.get("seo_title") ?? "").trim();
  const seoDesc = String(formData.get("seo_desc") ?? "").trim();

  return {
    parentId,
    tipo,
    nombre,
    resumen: resumen || null,
    tituloPagina,
    lead: lead || null,
    imagenAlt: imagenAlt || null,
    marca,
    descripcion,
    catalogoUrl: catalogoUrl || null,
    columnas,
    ctaTitulo: ctaTitulo || null,
    ctaTexto: ctaTexto || null,
    seoTitle: seoTitle || null,
    seoDesc: seoDesc || null,
  };
}

export async function crearCategoria(
  _prevState: ResultadoAccion | null,
  formData: FormData
): Promise<ResultadoAccion> {
  const campos = leerCampos(formData);
  if ("error" in campos) return errorResultado(campos.error, campos.campo);

  const supabase = await createClient();

  const imagen = await resolverImagen(supabase, formData);
  if (!imagen.ok) return errorResultado(imagen.error, "imagen");

  const slug = await generarSlugUnico(supabase, campos.parentId, campos.nombre);

  let consultaUltimo = supabase
    .from("categorias")
    .select("orden")
    .order("orden", { ascending: false })
    .limit(1);
  consultaUltimo = campos.parentId
    ? consultaUltimo.eq("parent_id", campos.parentId)
    : consultaUltimo.is("parent_id", null);
  const { data: ultimo } = await consultaUltimo.maybeSingle();

  const { error: insertError } = await supabase.from("categorias").insert({
    parent_id: campos.parentId,
    slug,
    tipo: campos.tipo,
    nombre: campos.nombre,
    resumen: campos.resumen,
    titulo_pagina: campos.tituloPagina,
    lead: campos.lead,
    imagen: imagen.ruta,
    imagen_alt: campos.imagenAlt,
    marca: campos.marca,
    descripcion: campos.descripcion,
    catalogo_url: campos.catalogoUrl,
    columnas: campos.columnas,
    cta_titulo: campos.ctaTitulo,
    cta_texto: campos.ctaTexto,
    seo_title: campos.seoTitle,
    seo_desc: campos.seoDesc,
    orden: (ultimo?.orden ?? 0) + 1,
    publicado: false,
  });

  if (insertError) {
    if (imagen.esNueva) await limpiarImagenSiFallaElGuardado(supabase, imagen.ruta);
    return errorResultado(mensajeDeErrorPostgres(insertError));
  }

  revalidatePath("/admin/productos");
  redirect("/admin/productos?exito=creado");
}

export async function actualizarCategoria(
  id: string,
  _prevState: ResultadoAccion | null,
  formData: FormData
): Promise<ResultadoAccion> {
  const campos = leerCampos(formData);
  if ("error" in campos) return errorResultado(campos.error, campos.campo);

  const supabase = await createClient();

  const actual = await supabase.from("categorias").select("*").eq("id", id).maybeSingle();
  if (!actual.data) return errorResultado("No se encontró la categoría.");

  // Evitar mover una categoría adentro de sí misma o de un descendiente suyo.
  if (campos.parentId) {
    const nuevoPadre = await supabase
      .from("categorias")
      .select("ruta")
      .eq("id", campos.parentId)
      .maybeSingle();
    if (
      nuevoPadre.data &&
      (nuevoPadre.data.ruta === actual.data.ruta ||
        nuevoPadre.data.ruta.startsWith(`${actual.data.ruta}/`))
    ) {
      return errorResultado(
        "No podés mover una categoría dentro de sí misma o de una de sus propias subcategorías.",
        "parent_id"
      );
    }
  }

  const imagen = await resolverImagen(supabase, formData);
  if (!imagen.ok) return errorResultado(imagen.error, "imagen");

  const slug = await generarSlugUnico(supabase, campos.parentId, campos.nombre, id);

  const { error: updateError } = await supabase
    .from("categorias")
    .update({
      parent_id: campos.parentId,
      slug,
      tipo: campos.tipo,
      nombre: campos.nombre,
      resumen: campos.resumen,
      titulo_pagina: campos.tituloPagina,
      lead: campos.lead,
      imagen: imagen.ruta,
      imagen_alt: campos.imagenAlt,
      marca: campos.marca,
      descripcion: campos.descripcion,
      catalogo_url: campos.catalogoUrl,
      columnas: campos.columnas,
      cta_titulo: campos.ctaTitulo,
      cta_texto: campos.ctaTexto,
      seo_title: campos.seoTitle,
      seo_desc: campos.seoDesc,
    })
    .eq("id", id);

  if (updateError) {
    if (imagen.esNueva) await limpiarImagenSiFallaElGuardado(supabase, imagen.ruta);
    return errorResultado(mensajeDeErrorPostgres(updateError));
  }

  revalidatePath("/admin/productos");
  redirect("/admin/productos?exito=editado");
}

export async function eliminarCategoria(id: string): Promise<ResultadoAccion> {
  const supabase = await createClient();
  const { error: deleteError } = await supabase.from("categorias").delete().eq("id", id);

  if (deleteError) {
    if (deleteError.code === "23503") {
      return errorResultado(
        "Esta categoría tiene subcategorías o páginas de producto adentro. Movelas o eliminalas primero, y después probá de nuevo."
      );
    }
    return errorResultado("No se pudo eliminar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/productos");
  return ok(undefined);
}

export async function alternarPublicadoCategoria(
  id: string,
  publicado: boolean
): Promise<ResultadoAccion> {
  const supabase = await createClient();
  const { error: updateError } = await supabase
    .from("categorias")
    .update({ publicado })
    .eq("id", id);

  if (updateError) {
    return errorResultado("No se pudo actualizar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/productos");
  return ok(undefined);
}

export async function moverCategoria(
  id: string,
  direccion: "arriba" | "abajo"
): Promise<ResultadoAccion> {
  const supabase = await createClient();

  const { data: nodo } = await supabase
    .from("categorias")
    .select("parent_id")
    .eq("id", id)
    .maybeSingle();
  if (!nodo) return errorResultado("No se pudo reordenar.");

  let consulta = supabase.from("categorias").select("id, orden").order("orden", { ascending: true });
  consulta = nodo.parent_id ? consulta.eq("parent_id", nodo.parent_id) : consulta.is("parent_id", null);
  const { data: hermanos, error: listError } = await consulta;

  if (listError || !hermanos) {
    return errorResultado("No se pudo reordenar. Probá de nuevo en unos segundos.");
  }

  const indice = hermanos.findIndex((h) => h.id === id);
  const indiceVecino = direccion === "arriba" ? indice - 1 : indice + 1;
  if (indice === -1 || indiceVecino < 0 || indiceVecino >= hermanos.length) {
    return ok(undefined);
  }

  const actual = hermanos[indice];
  const vecino = hermanos[indiceVecino];

  const [{ error: e1 }, { error: e2 }] = await Promise.all([
    supabase.from("categorias").update({ orden: vecino.orden }).eq("id", actual.id),
    supabase.from("categorias").update({ orden: actual.orden }).eq("id", vecino.id),
  ]);

  if (e1 || e2) {
    return errorResultado("No se pudo reordenar. Probá de nuevo en unos segundos.");
  }

  revalidatePath("/admin/productos");
  return ok(undefined);
}
