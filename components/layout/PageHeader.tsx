import type { ReactNode } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/common/Reveal";
import { conMarcaEmerson } from "@/lib/textEmphasis";

type PageHeaderProps = {
  title: string;
  /** Bajada opcional: uno o varios párrafos. */
  lead?: string | string[];
  /** Foto de portada a página completa (mismo tratamiento que el Hero de Inicio). */
  image?: string;
  imageAlt?: string;
  /** Contenido opcional a la derecha del título (ej. logo de marca asociada). Solo aplica con `image`. */
  rightSlot?: ReactNode;
  /** Clase de `object-position` para reencuadrar la foto (ej. cuando el header/logo tapa lo importante). Por defecto centrada. */
  imagePosition?: string;
};

/**
 * Encabezado de página reutilizable (Empresa, Emerson, Servicios, Productos,
 * Contacto): título grande + bajada. Sin `image`, fondo claro con tinte
 * radial; con `image`, portada foto a página completa con degradado navy.
 *
 * Con `image`, `-mt-16 md:-mt-24` compensa el alto del Header en su estado
 * transparente/inicial (h-16 en mobile, h-24 desde md) para que la foto
 * arranque en el borde superior real de la ventana (el Header flota
 * transparente encima hasta que se hace scroll — ver Header.tsx), con
 * padding extra arriba para que el título no quede tapado.
 */
export function PageHeader({
  title,
  lead,
  image,
  imageAlt = "",
  rightSlot,
  imagePosition = "object-center",
}: PageHeaderProps) {
  const parrafos = lead ? (Array.isArray(lead) ? lead : [lead]) : [];

  if (image) {
    return (
      <section className="relative -mt-16 overflow-hidden border-b border-border md:-mt-24">
        <div className="absolute inset-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className={`object-cover ${imagePosition}`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-900/80 to-primary-900/40"
          />
        </div>
        <Container className="relative flex flex-col gap-6 pb-16 pt-32 md:flex-row md:items-center md:justify-between md:pb-24 md:pt-40">
          <Reveal mode="mount" className="flex max-w-3xl flex-col gap-4">
            <h1 className="text-h1 font-bold text-text-invert md:text-display">
              {title}
            </h1>
            {parrafos.map((p, i) => (
              <p key={i} className="text-body text-slate-200 md:text-lg">
                {conMarcaEmerson(p, true)}
              </p>
            ))}
          </Reveal>
          {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
        </Container>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden border-b border-border bg-bg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_-10%,var(--color-primary-50),transparent_70%)]"
      />
      <Container className="relative py-16 md:py-20">
        <Reveal mode="mount" className="flex max-w-3xl flex-col gap-4">
          <h1 className="text-h1 font-bold text-text md:text-display">
            {title}
          </h1>
          {parrafos.map((p, i) => (
            <p key={i} className="text-body text-text-muted md:text-lg">
              {conMarcaEmerson(p)}
            </p>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
