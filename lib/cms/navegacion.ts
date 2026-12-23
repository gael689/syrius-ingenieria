import { getArbol, type NodoArbol } from "@/lib/cms/categorias";
import { getServicios } from "@/lib/cms/servicios";
import { createStaticClient } from "@/lib/supabase/static";
import type { NavItem } from "@/lib/types";

function categoriaANavItem(nodo: NodoArbol): NavItem {
  return {
    label: nodo.nombre,
    href: `/productos/${nodo.ruta}`,
    children: nodo.hijos.length ? nodo.hijos.map(categoriaANavItem) : undefined,
  };
}

/**
 * Árbol del menú principal: los ítems fijos (Inicio, Empresa, EMERSON,
 * Contacto) + Servicios y Productos armados desde la base. RLS ya filtra a
 * publicados para un visitante anónimo, así que no hace falta filtrar acá.
 */
export async function getNavegacionDinamica(): Promise<NavItem[]> {
  const supabase = createStaticClient();
  const [arbol, servicios] = await Promise.all([getArbol(supabase), getServicios(supabase)]);

  return [
    { label: "Inicio", href: "/" },
    { label: "Empresa", href: "/empresa" },
    { label: "EMERSON", href: "/emerson" },
    {
      label: "Servicios",
      href: "/servicios",
      children: servicios.map((s) => ({
        label: s.titulo,
        href: `/servicios/${s.slug}`,
      })),
    },
    {
      label: "Productos",
      href: "/productos",
      children: arbol.map(categoriaANavItem),
    },
    { label: "Contacto", href: "/contacto" },
  ];
}
