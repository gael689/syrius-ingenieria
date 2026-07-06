import { Container } from "@/components/layout/Container";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  /** Bajada opcional: uno o varios párrafos. */
  lead?: string | string[];
};

/**
 * Encabezado de página reutilizable (Empresa, Emerson, Servicios, Productos,
 * Contacto): eyebrow + título grande + bajada, con aire y borde inferior.
 */
export function PageHeader({ eyebrow, title, lead }: PageHeaderProps) {
  const parrafos = lead ? (Array.isArray(lead) ? lead : [lead]) : [];

  return (
    <section className="border-b border-border bg-bg">
      <Container className="py-16 md:py-20">
        <div className="flex max-w-3xl flex-col gap-4">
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
