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

/** Panel de un submenú simple (columna de links). */
function SimpleDropdown({ items }: { items: NavItem[] }) {
  return (
    <ul className="flex min-w-[240px] flex-col gap-0.5 p-2">
      {items.map((child) => (
        <li key={child.href}>
          <Link
            href={child.href}
            className="block rounded-sm px-3 py-2 text-small text-text-muted transition-colors hover:bg-primary-50 hover:text-primary"
          >
            {child.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Panel tipo mega-menú (columnas cuando hay sub-subcategorías). */
function MegaMenu({ items }: { items: NavItem[] }) {
  return (
    <div className="grid grid-cols-3 gap-6 p-6">
      {items.map((col) => (
        <div key={col.href} className="flex flex-col gap-2">
          <Link
            href={col.href}
            className="text-eyebrow uppercase text-primary transition-colors hover:text-primary-600"
          >
            {col.label}
          </Link>
          {col.children ? (
            <ul className="flex flex-col gap-0.5">
              {col.children.map((sub) => (
                <li key={sub.href}>
                  <Link
                    href={sub.href}
                    className="block rounded-sm px-2 py-1.5 text-small text-text-muted transition-colors hover:bg-primary-50 hover:text-primary"
                  >
                    {sub.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ))}
    </div>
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
        {navegacion.map((item) => {
          const active = isActive(pathname, item.href);
          const hasChildren = !!item.children?.length;
          const isMega = item.children?.some((c) => c.children?.length);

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
                className={`invisible absolute left-0 top-full z-40 pt-2 opacity-0 transition-[opacity,visibility] duration-150 group-hover/item:visible group-hover/item:opacity-100 group-focus-within/item:visible group-focus-within/item:opacity-100 ${
                  isMega ? "w-[560px]" : ""
                }`}
              >
                <div className="overflow-hidden rounded-md border border-border bg-surface shadow-md">
                  {isMega ? (
                    <MegaMenu items={item.children!} />
                  ) : (
                    <SimpleDropdown items={item.children!} />
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
