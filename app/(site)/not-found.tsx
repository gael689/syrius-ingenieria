import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: true },
};

/**
 * 404 del sitio público. Vive dentro de `(site)` para que conserve el Header y
 * el Footer: si el visitante llegó por un link viejo, lo importante es que
 * pueda seguir navegando, no que vea una pantalla vacía.
 */
export default function NotFound() {
  return (
    <section className="bg-bg">
      <Container className="flex flex-col items-start gap-6 py-24 md:items-center md:py-32 md:text-center">
        <p className="text-eyebrow uppercase tracking-[0.14em] text-primary">Error 404</p>
        <h1 className="max-w-2xl text-h1 font-bold text-text md:text-display">
          No encontramos esta página
        </h1>
        <p className="max-w-xl text-body text-text-muted md:text-lg">
          Puede que el enlace esté desactualizado o que la página haya cambiado de dirección.
          Podés volver al inicio o ver el catálogo de productos.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/" size="lg">
            Volver al inicio
          </Button>
          <Button href="/productos" size="lg" variant="secondary">
            Ver productos
          </Button>
        </div>
      </Container>
    </section>
  );
}
