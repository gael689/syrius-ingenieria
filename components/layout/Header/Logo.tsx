import Image from "next/image";
import Link from "next/link";
import { empresa } from "@/content/empresa";

type LogoProps = {
  className?: string;
  /** Clases para el tamaño de la imagen (alto fijo, ancho automático). */
  imgClassName?: string;
  /** Vuelve el logo blanco sólido (header transparente sobre el Hero). */
  invert?: boolean;
};

/**
 * Isotipo + wordmark de Syrius, enlazado al Inicio.
 *
 * Cuando `invert` puede cambiar en caliente (header transparente → sólido
 * al hacer scroll) superponemos las dos versiones del logo y hacemos un
 * crossfade por opacidad: un filtro CSS (`brightness-0 invert`) que
 * aparece/desaparece de golpe se siente brusco, la opacidad interpola
 * suave. El tamaño (`imgClassName`) se mantiene fijo — no transiciona,
 * porque no cambia con el scroll.
 */
export function Logo({
  className = "",
  imgClassName = "h-11 w-auto",
  invert = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${empresa.nombre} — Inicio`}
      className={`relative inline-flex items-center ${className}`}
    >
      <Image
        src="/logo/syrius-logo.png"
        alt={empresa.nombre}
        width={1080}
        height={298}
        priority
        className={`${imgClassName} transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          invert ? "opacity-0" : "opacity-100"
        }`}
      />
      <Image
        src="/logo/syrius-logo.png"
        alt=""
        aria-hidden="true"
        width={1080}
        height={298}
        className={`${imgClassName} absolute left-0 top-0 brightness-0 invert transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          invert ? "opacity-100" : "opacity-0"
        }`}
      />
    </Link>
  );
}
