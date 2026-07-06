import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  tone?: "primary" | "neutral" | "invert";
  className?: string;
};

const tones = {
  primary: "bg-primary-50 text-primary",
  neutral: "bg-bg-subtle text-text-muted border border-border",
  invert: "bg-white/10 text-text-invert",
};

/**
 * Pill chica para etiquetas (ej. "Emerson", "En stock").
 */
export function Badge({ children, tone = "primary", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-eyebrow uppercase ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
