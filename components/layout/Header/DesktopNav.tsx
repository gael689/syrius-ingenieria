"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { NavItem } from "@/lib/types";
import { NavAccordion } from "./NavAccordion";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Flechita decorativa junto al label (rota al abrir el panel), no es un botón aparte. */
function Chevron() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className="transition-transform duration-150 group-hover/item:rotate-180"
    >
      <path
        d="M3 4.5 6 7.5 9 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type DesktopNavProps = {
  navegacion: NavItem[];
  /** Header transparente sobre el Hero: texto blanco en vez de navy. */
  invert?: boolean;
};

/**
 * Navegación de escritorio.
 *
 * Primer nivel (Servicios, Productos): es un link normal — clickear navega
 * a su overview (/servicios, /productos) — y pasar el mouse por encima abre
 * el panel con sus hijos directos (CSS puro, `group`/`group-hover`, sin
 * JS de apertura).
 *
 * Dentro de ese panel, los hijos que a su vez tienen hijos (ej. "Elementos
 * finales de control" → Válvulas/Actuadores/...) NO se abren con hover —
 * hay que tocar su flechita — para no encadenar paneles hover uno arriba de
 * otro (ver `NavAccordion`, el mismo acordeón por click que usa el mobile).
 */
export function DesktopNav({ navegacion, invert = false }: DesktopNavProps) {
  const pathname = usePathname();

  // Al navegar (ej. clickear un link dentro del panel), sacar el foco para
  // que el panel abierto por :focus-within se cierre — si no, queda visible
  // sobre la página nueva porque el link clickeado retiene el foco.
  useEffect(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [pathname]);

  // Clickear el link de la página en la que ya estás no navega (mismo
  // href): forzamos volver arriba, al Hero/PageHeader de esa página.
  const handleClick = (href: string) => (e: React.MouseEvent) => {
    if (pathname === href) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const linkColor = (active: boolean) =>
    invert
      ? active
        ? "text-white"
        : "text-white/85 hover:text-white"
      : active
        ? "text-primary"
        : "text-text hover:text-primary";

  return (
    <nav aria-label="Principal" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {navegacion.map((item, index) => {
          const active = isActive(pathname, item.href);
          const hasChildren = !!item.children?.length;
          const alignRight = index >= navegacion.length / 2;

          if (!hasChildren) {
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={handleClick(item.href)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-sm px-3 py-2 text-lg font-bold transition-colors duration-[900ms] ${linkColor(active)}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          }

          return (
            <li key={item.href} className="group/item relative">
              <Link
                href={item.href}
                onClick={handleClick(item.href)}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-2 text-lg font-bold transition-colors duration-[900ms] ${linkColor(active)}`}
              >
                {item.label}
                <Chevron />
              </Link>
              <div
                className={`invisible absolute top-full z-40 pt-2 opacity-0 transition-[opacity,visibility] duration-150 group-hover/item:visible group-hover/item:opacity-100 group-focus-within/item:visible group-focus-within/item:opacity-100 ${
                  alignRight ? "right-0" : "left-0"
                }`}
              >
                <div className="max-h-[70vh] w-[280px] overflow-y-auto rounded-md border border-border bg-surface p-2 shadow-md">
                  <NavAccordion items={item.children!} onNavigate={() => {}} compact />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
