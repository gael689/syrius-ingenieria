import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export type TarjetaTexto = { titulo: string; texto: string; href?: string };

const base = "flex h-full flex-col gap-2 rounded-md border border-border bg-surface p-6 shadow-sm";

/** Tarjetas de título + texto; las que tienen `href` son un link entero. */
export function GrillaTarjetas({ tarjetas }: { tarjetas: TarjetaTexto[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(240px,1fr))]">
      {tarjetas.map(({ titulo, texto, href }) => (
        <li key={titulo}>
          {href ? (
            <Link href={href} className={`${base} group transition-colors duration-150 hover:border-primary`}>
              <h3 className="flex items-center justify-between gap-3 text-h3 font-semibold text-primary">
                {titulo}
                <Icon name="arrowRight" size={18} className="shrink-0" />
              </h3>
              <p className="text-body text-text-muted">{texto}</p>
            </Link>
          ) : (
            <div className={base}>
              <h3 className="text-h3 font-semibold text-text">{titulo}</h3>
              <p className="text-body text-text-muted">{texto}</p>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
