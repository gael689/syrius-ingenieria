import Image from "next/image";
import Link from "next/link";
import { empresa } from "@/content/empresa";

type LogoProps = {
  className?: string;
  /** Clases para el tamaño de la imagen (alto fijo, ancho automático). */
  imgClassName?: string;
};

/**
 * Isotipo + wordmark de Syrius, enlazado al Inicio.
 */
export function Logo({ className = "", imgClassName = "h-11 w-auto" }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${empresa.nombre} — Inicio`}
      className={`inline-flex items-center ${className}`}
    >
      <Image
        src="/logo/syrius-logo.png"
        alt={empresa.nombre}
        width={302}
        height={111}
        priority
        className={imgClassName}
      />
    </Link>
  );
}
