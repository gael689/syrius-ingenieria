import type { ElementType, ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  /** Elemento HTML a renderizar. Por defecto `div`. */
  as?: ElementType;
  className?: string;
};

/**
 * Contenedor centrado con ancho máximo (1200px) y padding lateral.
 * Única responsabilidad: acotar el ancho de la línea de contenido.
 */
export function Container({
  children,
  as: Tag = "div",
  className = "",
}: ContainerProps) {
  return (
    <Tag
      className={`mx-auto w-full max-w-[var(--container-site)] px-5 ${className}`}
    >
      {children}
    </Tag>
  );
}
