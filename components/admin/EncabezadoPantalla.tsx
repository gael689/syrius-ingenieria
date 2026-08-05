import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

type EncabezadoPantallaProps = {
  titulo: string;
  /** Qué controla esta pantalla y en qué parte del sitio aparece — siempre visible, no un tooltip. */
  explicacion: string;
  /** Link a la página pública correspondiente, si existe todavía. */
  verEnElSitioHref?: string;
  acciones?: React.ReactNode;
};

/**
 * Encabezado que abre cada pantalla del panel: dice qué es esto y dónde se
 * ve en el sitio, antes de mostrar cualquier control. Ver plan 6.1.
 */
export function EncabezadoPantalla({
  titulo,
  explicacion,
  verEnElSitioHref,
  acciones,
}: EncabezadoPantallaProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <h1 className="text-[2.25rem] font-bold leading-tight text-text md:text-[2.5rem]">
          {titulo}
        </h1>
        <p className="mt-2 text-lg text-text-muted">{explicacion}</p>
        {verEnElSitioHref ? (
          <Link
            href={verEnElSitioHref}
            target="_blank"
            className="mt-3 inline-flex items-center gap-2 text-base font-semibold text-primary hover:underline"
          >
            <Icon name="eye" size={18} />
            Ver en el sitio
          </Link>
        ) : null}
      </div>
      {acciones ? <div className="shrink-0">{acciones}</div> : null}
    </div>
  );
}
