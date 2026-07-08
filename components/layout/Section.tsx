import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionVariant = "default" | "subtle" | "dark";

type SectionProps = {
  children: ReactNode;
  /** Fondo de la sección. `dark` = navy con texto claro. */
  variant?: SectionVariant;
  /** Envolver el contenido en un Container. Por defecto true. */
  contained?: boolean;
  id?: string;
  className?: string;
};

const variantClass: Record<SectionVariant, string> = {
  default: "bg-bg text-text",
  subtle: "bg-bg-subtle text-text",
  dark: "bg-primary-900 text-text-invert",
};

/**
 * Franja de sección con ritmo vertical generoso y variante de fondo.
 * El aire es parte de la estética (docs/03): padding amplio en desktop.
 */
export function Section({
  children,
  variant = "default",
  contained = true,
  id,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 ${variantClass[variant]} ${className}`}
    >
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
