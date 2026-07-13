"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { NavItem } from "@/lib/types";
import { navegacion } from "@/content/navegacion";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Chevron simple (inline SVG, sin dependencias). */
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

/**
 * Panel de submenú, siempre vertical (una sola columna), soporte para un
 * nivel extra de anidamiento: cada ítem (con o sin hijos) es un link con el
 * mismo peso visual; los hijos, si existen, van indentados debajo.
 */
function SimpleDropdown({ items }: { items: NavItem[] }) {
  return (
    <ul className="flex w-full min-w-[260px] max-w-[300px] flex-col gap-1 p-2">
      {items.map((item) => (
        <li key={item.href} className="flex flex-col gap-0.5">
          <Link
            href={item.href}
            className="block rounded-sm px-3 py-2 text-small font-medium text-text transition-colors hover:bg-primary-50 hover:text-primary"
          >
            {item.label}
          </Link>
          {item.children?.length ? (
            <ul className="flex flex-col gap-0.5 pb-1">
              {item.children.map((sub) => (
                <li key={sub.href}>
                  <Link
                    href={sub.href}
                    className="block rounded-sm px-3 py-1.5 pl-6 text-small text-text-muted transition-colors hover:bg-primary-50 hover:text-primary"
                  >
                    {sub.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

type DesktopNavProps = {
  /** Header transparente sobre el Hero: texto blanco en vez de navy. */
  invert?: boolean;
};

/**
 * Navegación de escritorio. Los submenús se abren con hover y con foco de
 * teclado (group-focus-within), sin JS de apertura: CSS puro.
 */
export function DesktopNav({ invert = false }: DesktopNavProps) {
  const pathname = usePathname();

  // Al navegar (ej. clickear un link dentro del desplegable), sacar el foco
  // para que el panel abierto por :focus-within se cierre — si no, queda
  // visible sobre la página nueva porque el link clickeado retiene el foco.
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
                  className={`rounded-sm px-3 py-2 text-body font-bold transition-colors duration-300 ${linkColor(active)}`}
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
                className={`inline-flex items-center gap-1 rounded-sm px-3 py-2 text-body font-bold transition-colors duration-300 ${linkColor(active)}`}
              >
                {item.label}
                <Chevron />
              </Link>
              <div
                className={`invisible absolute top-full z-40 pt-2 opacity-0 transition-[opacity,visibility] duration-150 group-hover/item:visible group-hover/item:opacity-100 group-focus-within/item:visible group-focus-within/item:opacity-100 ${
                  alignRight ? "right-0" : "left-0"
                }`}
              >
                <div className="overflow-hidden rounded-md border border-border bg-surface shadow-md">
                  <SimpleDropdown items={item.children!} />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
