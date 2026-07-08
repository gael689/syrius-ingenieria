import Image from "next/image";
import { Container } from "@/components/layout/Container";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  /** Bajada opcional: uno o varios párrafos. */
  lead?: string | string[];
  /** Foto de portada a página completa (mismo tratamiento que el Hero de Inicio). */
  image?: string;
  imageAlt?: string;
};

/**
 * Encabezado de página reutilizable (Empresa, Emerson, Servicios, Productos,
 * Contacto): eyebrow + título grande + bajada. Sin `image`, fondo claro con
 * tinte radial; con `image`, portada foto a página completa con degradado navy.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  image,
  imageAlt = "",
}: PageHeaderProps) {
  const parrafos = lead ? (Array.isArray(lead) ? lead : [lead]) : [];

  if (image) {
    return (
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-900/80 to-primary-900/40"
          />
        </div>
        <Container className="relative py-16 md:py-24">
          <div className="animate-fade-in-up flex max-w-3xl flex-col gap-4">
            <p className="text-eyebrow uppercase text-slate-300">{eyebrow}</p>
            <h1 className="text-h1 font-bold text-text-invert md:text-display">
              {title}
            </h1>
            {parrafos.map((p, i) => (
              <p key={i} className="text-body text-slate-200 md:text-lg">
                {p}
              </p>
            ))}
          </div>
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
        <div className="animate-fade-in-up flex max-w-3xl flex-col gap-4">
          <p className="text-eyebrow uppercase text-primary">{eyebrow}</p>
          <h1 className="text-h1 font-bold text-text md:text-display">
            {title}
          </h1>
          {parrafos.map((p, i) => (
            <p key={i} className="text-body text-text-muted md:text-lg">
              {p}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}
