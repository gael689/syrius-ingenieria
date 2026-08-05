import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import type { Categoria } from "@/lib/cms/types";
import type { Database } from "@/lib/cms/database.types";

type Cliente = SupabaseClient<Database>;

export type NodoArbol = Categoria & { hijos: NodoArbol[] };

/** Todas las categorías, ordenadas y armadas en árbol (para /admin/productos, y para el menú público). */
export async function getArbol(supabase?: Cliente): Promise<NodoArbol[]> {
  const cliente = supabase ?? (await createClient());
  const { data, error } = await cliente
    .from("categorias")
    .select("*")
    .order("orden", { ascending: true });

  if (error) throw new Error(error.message);

  const porId = new Map<string, NodoArbol>();
  for (const c of data) porId.set(c.id, { ...c, hijos: [] });

  const raices: NodoArbol[] = [];
  for (const c of data) {
    const nodo = porId.get(c.id) as NodoArbol;
    if (c.parent_id && porId.has(c.parent_id)) {
      porId.get(c.parent_id)!.hijos.push(nodo);
    } else {
      raices.push(nodo);
    }
  }
  return raices;
}

/** Categoría por ruta completa, para el catch-all público (`/productos/[[...slug]]`). */
export async function getPorRuta(ruta: string, supabase?: Cliente): Promise<Categoria | null> {
  const cliente = supabase ?? (await createClient());
  const { data, error } = await cliente
    .from("categorias")
    .select("*")
    .eq("ruta", ruta)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}

/** Todas las rutas (RLS ya filtra a publicadas para un visitante anónimo), para `generateStaticParams`. */
export async function getRutasPublicadas(supabase?: Cliente): Promise<string[]> {
  const cliente = supabase ?? (await createClient());
  const { data, error } = await cliente.from("categorias").select("ruta");

  if (error) throw new Error(error.message);
  return data.map((c) => c.ruta);
}

/** Rutas + fecha de última edición, para declarar `lastModified` en el sitemap. */
export async function getRutasParaSitemap(
  supabase?: Cliente
): Promise<{ ruta: string; actualizado: string }[]> {
  const cliente = supabase ?? (await createClient());
  const { data, error } = await cliente.from("categorias").select("ruta, updated_at");

  if (error) throw new Error(error.message);
  return data.map((c) => ({ ruta: c.ruta, actualizado: c.updated_at }));
}

export async function getCategoriaPorId(id: string): Promise<Categoria | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categorias")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}

/** Hijos directos de una categoría (o de primer nivel si parentId es null), ordenados. */
export async function getHijos(parentId: string | null, supabase?: Cliente): Promise<Categoria[]> {
  const cliente = supabase ?? (await createClient());
  let consulta = cliente.from("categorias").select("*").order("orden", { ascending: true });
  consulta = parentId ? consulta.eq("parent_id", parentId) : consulta.is("parent_id", null);

  const { data, error } = await consulta;
  if (error) throw new Error(error.message);
  return data;
}

export type OpcionPadre = { id: string; etiqueta: string; nivel: number };

/**
 * Lista plana e indentada de categorías que pueden ser "padre" en el
 * selector del formulario: solo ramas (una hoja no puede tener hijos —
 * también lo valida el trigger de la base), y si se está editando una
 * categoría existente, se excluyen ella misma y sus descendientes (no
 * puede ser padre de sí misma).
 */
export async function getOpcionesDePadre(idAExcluir?: string): Promise<OpcionPadre[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categorias")
    .select("*")
    .order("orden", { ascending: true });

  if (error) throw new Error(error.message);

  const excluidos = new Set<string>();
  if (idAExcluir) {
    excluidos.add(idAExcluir);
    let cambio = true;
    while (cambio) {
      cambio = false;
      for (const c of data) {
        if (c.parent_id && excluidos.has(c.parent_id) && !excluidos.has(c.id)) {
          excluidos.add(c.id);
          cambio = true;
        }
      }
    }
  }

  const porId = new Map(data.map((c) => [c.id, c]));
  function nivelDe(c: Categoria): number {
    let nivel = 0;
    let actual = c;
    while (actual.parent_id) {
      const padre = porId.get(actual.parent_id);
      if (!padre) break;
      nivel += 1;
      actual = padre;
    }
    return nivel;
  }

  return data
    .filter((c) => c.tipo === "rama" && !excluidos.has(c.id))
    .map((c) => ({ id: c.id, etiqueta: `${"— ".repeat(nivelDe(c))}${c.nombre}`, nivel: nivelDe(c) }));
}

/**
 * Cadena de ancestros de una categoría, de la raíz hasta ella misma, para
 * armar la miga de pan (`BreadcrumbList`) de los datos estructurados.
 */
export async function getMigas(
  categoria: Categoria,
  supabase?: Cliente
): Promise<{ nombre: string; ruta: string }[]> {
  const cliente = supabase ?? (await createClient());
  const { data, error } = await cliente.from("categorias").select("id, parent_id, nombre, ruta");

  if (error) throw new Error(error.message);

  const porId = new Map(data.map((c) => [c.id, c]));
  const cadena: { nombre: string; ruta: string }[] = [];

  let actual = porId.get(categoria.id);
  while (actual) {
    cadena.unshift({ nombre: actual.nombre, ruta: `/productos/${actual.ruta}` });
    actual = actual.parent_id ? porId.get(actual.parent_id) : undefined;
  }

  return [
    { nombre: "Inicio", ruta: "/" },
    { nombre: "Productos", ruta: "/productos" },
    ...cadena,
  ];
}

export type CtaEfectivo = { titulo: string; texto: string };

export const CTA_POR_DEFECTO: CtaEfectivo = {
  titulo: "¿Necesitás asesoramiento para elegir el producto adecuado?",
  texto: "Contanos tu aplicación y te asesoramos sin compromiso.",
};

/** Resuelve el CTA heredando del padre más cercano que lo tenga definido. */
export async function getCtaEfectivo(categoria: Categoria, supabase?: Cliente): Promise<CtaEfectivo> {
  if (categoria.cta_titulo && categoria.cta_texto) {
    return { titulo: categoria.cta_titulo, texto: categoria.cta_texto };
  }

  const cliente = supabase ?? (await createClient());
  let parentId = categoria.parent_id;
  while (parentId) {
    const { data: padre } = await cliente
      .from("categorias")
      .select("*")
      .eq("id", parentId)
      .maybeSingle();
    if (!padre) break;
    if (padre.cta_titulo && padre.cta_texto) {
      return { titulo: padre.cta_titulo, texto: padre.cta_texto };
    }
    parentId = padre.parent_id;
  }

  return CTA_POR_DEFECTO;
}
