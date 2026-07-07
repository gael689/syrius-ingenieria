"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
 * nivel extra de anidamiento: las categorías con hijos se muestran como
 * agrupador (no-link) con sus hijos indentados debajo.
 */
function SimpleDropdown({ items }: { items: NavItem[] }) {
  return (
    <ul className="flex w-full min-w-[260px] max-w-[300px] flex-col gap-1 p-2">
      {items.map((item) =>
        item.children?.length ? (
          <li key={item.href} className="flex flex-col gap-0.5 py-1">
            <span className="block px-3 pb-1 text-eyebrow uppercase text-primary/80">
              {item.label}
            </span>
            <ul className="flex flex-col gap-0.5">
              {item.children.map((sub) => (
                <li key={sub.href}>
                  <Link
                    href={sub.href}
                    className="block rounded-sm px-3 py-2 pl-6 text-small text-text-muted transition-colors hover:bg-primary-50 hover:text-primary"
                  >
                    {sub.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ) : (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block rounded-sm px-3 py-2 text-small text-text-muted transition-colors hover:bg-primary-50 hover:text-primary"
            >
              {item.label}
            </Link>
          </li>
        )
      )}
    </ul>
  );
}

/**
 * Navegación de escritorio. Los submenús se abren con hover y con foco de
 * teclado (group-focus-within), sin JS de apertura: CSS puro.
 */
export function DesktopNav() {
  const pathname = usePathname();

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
                  aria-current={active ? "page" : undefined}
                  className={`rounded-sm px-3 py-2 text-small font-medium transition-colors hover:text-primary ${
                    active ? "text-primary" : "text-text"
                  }`}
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
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1 rounded-sm px-3 py-2 text-small font-medium transition-colors hover:text-primary ${
                  active ? "text-primary" : "text-text"
                }`}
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
