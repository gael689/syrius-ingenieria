"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type AdminNavLinkProps = {
  href: string;
  icon: ReactNode;
  children: ReactNode;
};

/** Ítem de navegación del panel, resaltado cuando es la sección actual. */
export function AdminNavLink({ href, icon, children }: AdminNavLinkProps) {
  const pathname = usePathname();
  const activo = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={activo ? "page" : undefined}
      className={`flex min-h-12 items-center gap-3 rounded-md px-4 text-lg font-medium transition-colors ${
        activo
          ? "bg-primary text-text-invert"
          : "text-text hover:bg-primary-50 hover:text-primary"
      }`}
    >
      {icon}
      {children}
    </Link>
  );
}
