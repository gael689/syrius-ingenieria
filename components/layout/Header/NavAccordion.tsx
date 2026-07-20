"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/types";

/** Flechita que rota al expandir (mismo ícono en mobile y desktop). */
function ExpandIcon({ expanded }: { expanded: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type AccordionRowProps = {
  item: NavItem;
  onNavigate: () => void;
  depth: number;
  compact: boolean;
};

/**
 * Fila de acordeón por click (no hover): el label navega, la flechita
 * despliega los hijos hacia abajo, indentados. Recursiva — sin límite de
 * profundidad. Se usa tal cual en el menú mobile y, dentro de un panel
 * flotante, en el menú desktop (`compact` ajusta el tamaño de toque/tipografía).
 */
function AccordionRow({ item, onNavigate, depth, compact }: AccordionRowProps) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = !!item.children?.length;
  const pathname = usePathname();

  return (
    <li className={compact ? "" : "border-b border-border/60 last:border-b-0"}>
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
          className={`flex-1 rounded-sm text-text transition-colors hover:text-primary ${
            compact ? "px-3 py-2 text-small" : "py-3 text-body"
          }`}
        >
          {item.label}
        </Link>
        {hasChildren ? (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-label={`${expanded ? "Contraer" : "Expandir"} ${item.label}`}
            className={`grid place-items-center text-slate-600 transition-colors hover:text-primary ${
              compact ? "h-8 w-8" : "h-10 w-10"
            }`}
          >
            <ExpandIcon expanded={expanded} />
          </button>
        ) : null}
      </div>
      {hasChildren && expanded ? (
        <ul className={`flex flex-col ${depth === 0 ? "pl-4" : "pl-6"}`}>
          {item.children!.map((sub) => (
            <AccordionRow key={sub.href} item={sub} onNavigate={onNavigate} depth={depth + 1} compact={compact} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

type NavAccordionProps = {
  items: NavItem[];
  onNavigate: () => void;
  /** Versión más compacta para el panel flotante de escritorio. */
  compact?: boolean;
};

export function NavAccordion({ items, onNavigate, compact = false }: NavAccordionProps) {
  return (
    <ul className="flex flex-col">
      {items.map((item) => (
        <AccordionRow key={item.href} item={item} onNavigate={onNavigate} depth={0} compact={compact} />
      ))}
    </ul>
  );
}
