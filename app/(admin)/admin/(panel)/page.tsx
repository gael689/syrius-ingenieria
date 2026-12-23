import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "Inicio" };

const modulos = [
  {
    titulo: "Analítica",
    descripcion: "Cuánta gente entra al sitio, de dónde viene y cuántos intentan contactarse.",
    href: "/admin/analitica",
    icon: "chart" as const,
  },
  {
    titulo: "Servicios",
    descripcion: "Crear, editar, ocultar y ordenar los servicios que se muestran en la página Servicios y en el menú.",
    href: "/admin/servicios",
    icon: "wrench" as const,
  },
  {
    titulo: "Productos",
    descripcion: "Categorías, subcategorías y fichas de producto de todo /productos.",
    href: "/admin/productos",
    icon: "package" as const,
  },
  {
    titulo: "Productos destacados",
    descripcion: "El carrusel de modelos destacados que se ve al entrar a /emerson.",
    href: "/admin/destacados",
    icon: "spark" as const,
  },
  {
    titulo: "Logos de clientes",
    descripcion: 'La sección "Empresas que eligen trabajar con nosotros" de la página Empresa.',
    href: "/admin/clientes",
    icon: "users" as const,
  },
  {
    titulo: "LinkedIn",
    descripcion: "Las publicaciones embebidas al final de la página de Inicio.",
    href: "/admin/linkedin",
    icon: "chat" as const,
  },
];

export default function AdminInicioPage() {
  return (
    <div>
      <h1 className="text-[2.25rem] font-bold text-text md:text-[2.5rem]">Hola de nuevo</h1>
      <p className="mt-2 max-w-2xl text-lg text-text-muted">
        Desde acá administrás el contenido del sitio. Elegí qué querés editar.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {modulos.map((m) => (
          <Link
            key={m.titulo}
            href={m.href}
            className="rounded-lg border-2 border-border bg-surface p-6 transition-colors hover:border-primary hover:bg-primary-50"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-primary-50 text-primary">
                <Icon name={m.icon} size={24} />
              </span>
              <h2 className="text-2xl font-semibold text-text">{m.titulo}</h2>
            </div>
            <p className="mt-3 text-base text-text-muted">{m.descripcion}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
