import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/common/Reveal";
import { brochureEmpresa } from "@/content/empresa-pagina";

/**
 * Franja angosta debajo de "Quiénes somos" para descargar el brochure
 * institucional. Fondo `bg-bg` (el mismo de la página) en vez de
 * `bg-tint-panel`: un poco más claro que la sección de arriba, así se lee
 * como un cierre liviano de esa sección y no como un bloque nuevo.
 */
export function BrochureBand() {
  return (
    <section className="border-y border-border bg-bg">
      <Container className="flex flex-col items-start gap-6 py-8 md:flex-row md:items-center md:justify-between md:py-10">
        <Reveal className="flex items-center gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary">
            <Icon name="document" size={22} />
          </span>
          <div>
            <h2 className="text-h3 font-bold text-text">{brochureEmpresa.titulo}</h2>
            <p className="text-small text-text-muted">{brochureEmpresa.texto}</p>
          </div>
        </Reveal>

        <a
          href={brochureEmpresa.archivo}
          download
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-body font-medium text-text-invert transition-colors duration-150 hover:bg-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <Icon name="download" size={18} />
          {brochureEmpresa.ctaLabel}
        </a>
      </Container>
    </section>
  );
}
