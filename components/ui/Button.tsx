import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "inverse" | "outline-inverse";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-text-invert hover:bg-primary-600",
  secondary:
    "border border-primary text-primary bg-transparent hover:bg-primary-50",
  ghost: "text-primary bg-transparent hover:bg-primary-50",
  // Para CTAs sobre fondos navy: pill blanca con texto navy.
  inverse: "bg-white text-primary hover:bg-slate-300",
  // Secundario sobre fondos navy: contorno blanco, se rellena al hover.
  "outline-inverse":
    "border border-white/60 text-text-invert bg-transparent hover:border-white hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "text-small px-4 py-2.5",
  lg: "text-body px-6 py-3",
};

function classesFor(variant: Variant, size: Size, extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps & {
  href: string;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className">;

type ButtonAsButton = CommonProps & {
  href?: undefined;
} & Omit<ComponentPropsWithoutRef<"button">, "className">;

/**
 * Botón/CTA con variantes primary / secondary / ghost. Si recibe `href`
 * renderiza un <Link> (navegación interna); si no, un <button>.
 */
export function Button(props: ButtonAsLink | ButtonAsButton) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
  } = props;
  const classes = classesFor(variant, size, className);

  if (props.href !== undefined) {
    const { href, variant: _v, size: _s, className: _c, children: _ch, ...rest } =
      props as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, ...rest } =
    props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
