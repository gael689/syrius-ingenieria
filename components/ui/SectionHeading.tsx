import type { ReactNode } from "react";

type SectionHeadingProps = {
  /** Texto chico en mayúsculas sobre el título (recurso institucional). */
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  /** Color del bloque, para usar sobre fondos oscuros. */
  tone?: "default" | "invert";
  className?: string;
};

/**
 * Encabezado de sección: eyebrow + título + subtítulo opcional.
 * Única responsabilidad: jerarquía tipográfica de una sección.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "default",
  className = "",
}: SectionHeadingProps) {
  const isInvert = tone === "invert";
  const alignClass =
    align === "center" ? "text-center mx-auto items-center" : "items-start";

  return (
    <div className={`flex flex-col gap-3 ${alignClass} ${className}`}>
      {eyebrow ? (
        <span
          className={`text-eyebrow uppercase ${
            isInvert ? "text-slate-300" : "text-primary"
          }`}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`text-h2 font-semibold md:text-display ${
          isInvert ? "text-text-invert" : "text-text"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`text-body max-w-[60ch] ${
            align === "center" ? "mx-auto" : ""
          } ${isInvert ? "text-slate-300" : "text-text-muted"}`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
