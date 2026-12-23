import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { AdminNavLink } from "@/components/admin/AdminNavLink";
import { ExcluirNavegador } from "@/components/analitica/ExcluirNavegador";
import { cerrarSesion } from "@/lib/cms/mutations/auth";

/**
 * Estructura fija del panel: barra lateral con los módulos + topbar con el
 * usuario logueado y "Cerrar sesión". Ver docs/plan-panel-admin.md 6.1: todo
 * grande, nada que haga falta explicar por fuera de la propia pantalla.
 */
export function AdminShell({
  email,
  children,
}: {
  email: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <ExcluirNavegador />
      <aside className="flex shrink-0 flex-col gap-1 border-b border-border bg-surface p-4 md:w-72 md:border-b-0 md:border-r md:p-6">
        <div className="mb-4 px-2">
          <p className="text-[1.375rem] font-bold text-primary">Panel Syrius</p>
          <p className="text-base text-text-muted">Administrar el sitio</p>
        </div>

        <nav className="flex flex-col gap-1" aria-label="Secciones del panel">
          <AdminNavLink href="/admin" icon={<Icon name="gauge" size={22} />}>
            Inicio
          </AdminNavLink>
          <AdminNavLink href="/admin/analitica" icon={<Icon name="chart" size={22} />}>
            Analítica
          </AdminNavLink>
          <AdminNavLink href="/admin/servicios" icon={<Icon name="wrench" size={22} />}>
            Servicios
          </AdminNavLink>
          <AdminNavLink href="/admin/productos" icon={<Icon name="package" size={22} />}>
            Productos
          </AdminNavLink>
          <AdminNavLink href="/admin/destacados" icon={<Icon name="spark" size={22} />}>
            Productos destacados
          </AdminNavLink>
          <AdminNavLink href="/admin/clientes" icon={<Icon name="users" size={22} />}>
            Logos de clientes
          </AdminNavLink>
          <AdminNavLink href="/admin/linkedin" icon={<Icon name="chat" size={22} />}>
            LinkedIn
          </AdminNavLink>
        </nav>

        <div className="mt-auto flex flex-col gap-3 pt-6">
          <Link
            href="/"
            target="_blank"
            className="flex min-h-12 items-center gap-2 rounded-md px-4 text-base font-medium text-primary hover:bg-primary-50"
          >
            <Icon name="eye" size={20} />
            Ver el sitio
          </Link>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex min-h-16 items-center justify-between gap-4 border-b border-border bg-surface px-4 md:px-8">
          <p className="truncate text-base text-text-muted">{email}</p>
          <form action={cerrarSesion}>
            <button
              type="submit"
              className="min-h-12 rounded-md px-4 text-base font-semibold text-primary hover:bg-primary-50"
            >
              Cerrar sesión
            </button>
          </form>
        </header>

        <main className="flex-1 px-4 py-8 md:px-8 md:py-10">{children}</main>
      </div>
    </div>
  );
}
