import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "peligro" | "ghost";

const base =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-md px-6 text-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:opacity-60 disabled:pointer-events-none";

const variantes: Record<Variant, string> = {
  primary: "bg-primary text-text-invert hover:bg-primary-600",
  secondary: "border-2 border-primary text-primary bg-transparent hover:bg-primary-50",
  peligro: "border-2 border-error text-error bg-transparent hover:bg-error/10",
  ghost: "text-text-muted hover:bg-bg-subtle hover:text-text",
};

type ComunesProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ComoLink = ComunesProps & {
  href: string;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className">;

type ComoBoton = ComunesProps & {
  href?: undefined;
} & Omit<ComponentPropsWithoutRef<"button">, "className">;

/** Botón grande del panel (56px de alto, 18px de texto — ver plan 6.1). */
export function BotonAdmin(props: ComoLink | ComoBoton) {
  const { variant = "primary", className = "", children } = props;
  const clases = `${base} ${variantes[variant]} ${className}`.trim();

  if (props.href !== undefined) {
    const { href, variant: _v, className: _c, children: _ch, ...resto } = props as ComoLink;
    return (
      <Link href={href} className={clases} {...resto}>
        {children}
      </Link>
    );
  }

  const { variant: _v, className: _c, children: _ch, href: _h, ...resto } = props as ComoBoton;
  return (
    <button className={clases} {...resto}>
      {children}
    </button>
  );
}
