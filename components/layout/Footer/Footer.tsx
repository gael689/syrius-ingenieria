import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Header/Logo";
import { empresa } from "@/content/empresa";
import type { NavItem } from "@/lib/types";
import { conMarcaEmerson } from "@/lib/textEmphasis";

const anio = 2026;

/** Columna de links reutilizable dentro del footer. */
function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-eyebrow uppercase text-slate-300">{title}</h3>
      <ul className="flex flex-col gap-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-small text-slate-300 transition-colors hover:text-text-invert"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Footer institucional: logo + descripción, columnas de navegación y
 * productos, datos de contacto y franja de copyright.
 */
export function Footer({ navegacion }: { navegacion: NavItem[] }) {
  const principal = navegacion
    .filter((i) => !["/"].includes(i.href))
    .map((i) => ({ label: i.label, href: i.href }));

  const productos =
    navegacion.find((i) => i.href === "/productos")?.children?.map((c) => ({
      label: c.label,
      href: c.href,
    })) ?? [];

  return (
    <footer className="bg-primary-900 text-text-invert">
      <Container className="py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div className="flex flex-col gap-4">
            <Logo imgClassName="h-12 w-auto" invert />
            <p className="max-w-xs text-small text-slate-300">
              {conMarcaEmerson(empresa.descripcionBreve, true)} {empresa.tagline}
            </p>
          </div>

          <LinkColumn title="Navegación" links={principal} />
          <LinkColumn title="Productos" links={productos} />

          <div className="flex flex-col gap-3">
            <h3 className="text-eyebrow uppercase text-slate-300">Contacto</h3>
            <ul className="flex flex-col gap-2 text-small text-slate-300">
              <li>{empresa.direccion}</li>
              {empresa.telefono ? (
                <li>
                  <a
                    href={`tel:${empresa.telefono}`}
                    className="transition-colors hover:text-text-invert"
                  >
                    {empresa.telefono}
                  </a>
                </li>
              ) : null}
              {empresa.email ? (
                <li>
                  <a
                    href={`mailto:${empresa.email}`}
                    className="transition-colors hover:text-text-invert"
                  >
                    {empresa.email}
                  </a>
                </li>
              ) : null}
              <li>
                <a
                  href={empresa.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-text-invert"
                >
                  LinkedIn ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-small text-slate-300 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-4">
            <p>
              © {anio} {empresa.nombre}
            </p>
            <p>{conMarcaEmerson("Representantes de EMERSON Automation Solutions en Bahía Blanca y la zona.", true)}</p>
          </div>
          <a
            href="https://gaelgonzalez.com.ar"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit text-small text-slate-300 transition-colors hover:text-text-invert"
          >
            Desarrollado por{" "}
            <span className="border-b border-white/30 pb-0.5 font-medium transition-colors hover:border-white">
              Gael Gonzalez
            </span>
          </a>
        </Container>
      </div>
    </footer>
  );
}
