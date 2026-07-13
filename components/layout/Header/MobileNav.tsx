"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/types";
import { navegacion } from "@/content/navegacion";

type MobileNavProps = {
  open: boolean;
  onNavigate: () => void;
};

/** Sub-lista expandida de un ítem con hijos. */
function SubList({
  items,
  onNavigate,
  depth,
}: {
  items: NavItem[];
  onNavigate: () => void;
  depth: number;
}) {
  return (
    <ul className={`flex flex-col ${depth === 1 ? "pl-4" : "pl-6"}`}>
      {items.map((item) => (
        <MobileRow
          key={item.href}
          item={item}
          onNavigate={onNavigate}
          depth={depth}
        />
      ))}
    </ul>
  );
}

/** Fila del acordeón: link, y si tiene hijos, botón para expandir. */
function MobileRow({
  item,
  onNavigate,
  depth,
}: {
  item: NavItem;
  onNavigate: () => void;
  depth: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = !!item.children?.length;
  const pathname = usePathname();

  return (
    <li className="border-b border-border/60 last:border-b-0">
      <div className="flex items-center justify-between">
        <Link
          href={item.href}
          onClick={(e) => {
            // Clickear el link de la página en la que ya estás no navega:
            // forzamos volver arriba, al Hero/PageHeader de esa página.
            if (pathname === item.href) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
            onNavigate();
          }}
          className="flex-1 py-3 text-body text-text transition-colors hover:text-primary"
        >
          {item.label}
        </Link>
        {hasChildren ? (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-label={`${expanded ? "Contraer" : "Expandir"} ${item.label}`}
            className="grid h-10 w-10 place-items-center text-slate-600 transition-colors hover:text-primary"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className={`transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
            >
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ) : null}
      </div>
      {hasChildren && expanded ? (
        <SubList
          items={item.children!}
          onNavigate={onNavigate}
          depth={depth + 1}
        />
      ) : null}
    </li>
  );
}

/**
 * Menú mobile a pantalla completa (bajo el header). Acordeón por niveles.
 */
export function MobileNav({ open, onNavigate }: MobileNavProps) {
  const pathname = usePathname();

  if (!open) return null;

  return (
    <div
      id="mobile-nav"
      className="lg:hidden border-t border-border bg-surface"
    >
      <nav aria-label="Principal (mobile)" className="px-5 pb-6 pt-2">
        <ul className="flex flex-col">
          {navegacion.map((item) => (
            <MobileRow
              key={`${item.href}-${pathname}`}
              item={item}
              onNavigate={onNavigate}
              depth={0}
            />
          ))}
        </ul>
      </nav>
    </div>
  );
}
