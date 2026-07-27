import Image from "next/image";
import Link from "next/link";

type EmersonBadgeProps = {
  /**
   * "white": el logo solo, pintado blanco sólido (mismo filtro que el logo
   * del Header invertido) — para fondos oscuros (ej. EmersonStrip, navy),
   * sin placa de fondo. "plain": logo a color + texto "Representante
   * oficial de", para fondos claros donde el logo ya se lee bien así.
   */
  variant?: "white" | "plain";
  /** "lg" para usos protagónicos (ej. Hero de /emerson); "md" por defecto. */
  size?: "md" | "lg";
  className?: string;
};

const whiteSize: Record<"md" | "lg", string> = {
  md: "h-10 w-auto md:h-12",
  lg: "h-20 w-auto md:h-28",
};

const plainSize: Record<"md" | "lg", string> = {
  md: "h-6 w-auto md:h-7",
  lg: "h-10 w-auto md:h-12",
};

/**
 * Logo oficial de Emerson Automation Solutions, en las dos variantes que
 * usa el sitio para reforzar la representación oficial (ver docs/04).
 * Siempre enlaza a /emerson: dondequiera que aparezca el logo, tocarlo
 * lleva a la página de Emerson.
 */
export function EmersonBadge({
  variant = "plain",
  size = "md",
  className = "",
}: EmersonBadgeProps) {
  const logo = (
    <Image
      src="/images/emerson/emerson-logo.png"
      alt="Emerson Automation Solutions"
      width={1280}
      height={540}
      className={
        variant === "white"
          ? `${whiteSize[size]} brightness-0 invert`
          : plainSize[size]
      }
    />
  );

  if (variant === "white") {
    return (
      <Link
        href="/emerson"
        aria-label="Ir a la página de Emerson"
        className={`inline-flex w-fit items-center ${className}`}
      >
        {logo}
      </Link>
    );
  }

  return (
    <Link
      href="/emerson"
      aria-label="Ir a la página de Emerson"
      className={`inline-flex items-center gap-4 ${className}`}
    >
      <span className="translate-y-4 text-eyebrow uppercase text-text-muted">
        Representante oficial de
      </span>
      {logo}
    </Link>
  );
}
