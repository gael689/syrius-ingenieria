import Image from "next/image";
import Link from "next/link";
import { empresa } from "@/content/empresa";

/**
 * Isotipo + wordmark de Syrius, enlazado al Inicio.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${empresa.nombre} — Inicio`}
      className={`inline-flex items-center ${className}`}
    >
      <Image
        src="/logo/syrius-logo.png"
        alt={empresa.nombre}
        width={168}
        height={45}
        priority
        className="h-9 w-auto"
      />
    </Link>
  );
}
