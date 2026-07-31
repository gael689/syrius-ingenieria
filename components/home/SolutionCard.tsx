import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

type SolutionCardProps = {
  src: string;
  alt: string;
  title: string;
  text: string;
  href: string;
  ctaLabel: string;
  /** Aspect ratio de la foto; `3/4` (retrato) por defecto. Usar `4/3` para
   *  fotos de planta apaisadas, para no recortar de más. */
  aspect?: "3/4" | "4/3";
  /** true para vista previa con una imagen recién elegida en el panel (URL `blob:` local). */
  unoptimized?: boolean;
};

/**
 * Card de solución con overlay navy marcado (no solo degradado leve) y un
 * botón visible sobre la imagen, para que se entienda de un vistazo que
 * lleva a otra sección. Reutilizada en el preview de soluciones del Inicio
 * y en las grillas de categorías de Productos.
 */
export function SolutionCard({
  src,
  alt,
  title,
  text,
  href,
  ctaLabel,
  aspect = "3/4",
  unoptimized = false,
}: SolutionCardProps) {
  return (
    <Link
      href={href}
      className={`group relative block ${
        aspect === "4/3" ? "aspect-[4/3]" : "aspect-[3/4]"
      } overflow-hidden rounded-md shadow-sm transition-shadow duration-200 hover:shadow-md`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized={unoptimized}
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-primary-900/95 via-primary-900/60 to-primary-900/20 transition-colors duration-300 group-hover:via-primary-900/75"
      />
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-2 p-6">
        <h3 className="text-h3 font-semibold text-text-invert">{title}</h3>
        <p className="text-small text-slate-200">{text}</p>
        <span className="mt-2 inline-flex items-center gap-2 rounded-md border border-white/70 px-4 py-2 text-small font-semibold text-text-invert transition-colors duration-200 group-hover:border-white group-hover:bg-white group-hover:text-primary">
          {ctaLabel}
          <Icon
            name="arrowRight"
            size={16}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}
