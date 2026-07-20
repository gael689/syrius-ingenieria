import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

type CTABandProps = {
  title: ReactNode;
  text?: ReactNode;
  buttonLabel: string;
  buttonHref: string;
  /** Fondo: `primary` (navy vivo) o `dark` (navy profundo). */
  tone?: "primary" | "dark";
};

/**
 * Franja navy de llamada a la acción, reutilizable al cierre de las páginas.
 */
export function CTABand({
  title,
  text,
  buttonLabel,
  buttonHref,
  tone = "primary",
}: CTABandProps) {
  const bg = tone === "dark" ? "bg-primary-900" : "bg-primary";
  return (
    <section className={`${bg} text-text-invert`}>
      <Container className="flex flex-col items-start gap-6 py-16 md:items-center md:py-20 md:text-center">
        <h2 className="max-w-3xl text-h2 font-semibold text-text-invert md:text-h1">
          {title}
        </h2>
        {text ? (
          <p className="max-w-2xl text-body text-slate-300">{text}</p>
        ) : null}
        <Button href={buttonHref} size="lg" variant="inverse">
          {buttonLabel}
        </Button>
      </Container>
    </section>
  );
}
