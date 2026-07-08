import type { ElementType, ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  as?: ElementType;
  /** Añade elevación sutil al hover (para tarjetas enlazadas). */
  interactive?: boolean;
  className?: string;
  /** Props extra reenviadas al elemento (ej. `href` cuando `as={Link}`). */
  [prop: string]: unknown;
};

/**
 * Superficie base reutilizable: borde suave, radio y padding.
 * Con `interactive`, eleva la sombra al hover (transición sutil).
 */
export function Card({
  children,
  as: Tag = "div",
  interactive = false,
  className = "",
  ...rest
}: CardProps) {
  const hover = interactive
    ? "transition-shadow duration-150 hover:shadow-md hover:border-slate-300"
    : "";
  return (
    <Tag
      className={`rounded-md border border-border bg-surface p-6 shadow-sm ${hover} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
