"use client";

import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/types";
import { NavAccordion } from "./NavAccordion";

type MobileNavProps = {
  navegacion: NavItem[];
  open: boolean;
  onNavigate: () => void;
};

/**
 * Menú mobile a pantalla completa (bajo el header). Acordeón por niveles
 * (ver `NavAccordion`). Altura acotada al alto de viewport restante (`100dvh`
 * menos el header, h-28) con scroll propio: el body queda con scroll
 * bloqueado mientras el menú está abierto (ver Header.tsx), así que el panel
 * necesita su propio scroll interno o el contenido que no entra en pantalla
 * queda inalcanzable al expandir categorías con muchos hijos (Productos).
 */
export function MobileNav({ navegacion, open, onNavigate }: MobileNavProps) {
  const pathname = usePathname();

  if (!open) return null;

  return (
    <div
      id="mobile-nav"
      className="lg:hidden max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain border-t border-border bg-surface"
    >
      <nav aria-label="Principal (mobile)" className="px-5 pb-6 pt-2">
        <NavAccordion key={pathname} items={navegacion} onNavigate={onNavigate} />
      </nav>
    </div>
  );
}
