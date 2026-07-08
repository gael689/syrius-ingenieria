import Image from "next/image";
import Link from "next/link";
import type { ElementType } from "react";

type Aspect = "video" | "square" | "portrait";

const aspectClass: Record<Aspect, string> = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-[3/4]",
};

type PhotoCardProps = {
  src: string;
  alt: string;
  title: string;
  text?: string;
  href?: string;
  aspect?: Aspect;
  sizes?: string;
  className?: string;
};

/**
 * Card con foto a pantalla completa: título y texto de apoyo integrados
 * sobre la propia imagen (degradado navy), en vez de un panel blanco
 * separado debajo — para que se sienta parte de la página y no un
 * componente genérico. Enlaza a `href` si se pasa.
 */
export function PhotoCard({
  src,
  alt,
  title,
  text,
  href,
  aspect = "video",
  sizes = "(max-width: 768px) 100vw, 33vw",
  className = "",
}: PhotoCardProps) {
  const Wrapper: ElementType = href ? Link : "div";
  const wrapperProps = href ? { href } : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`group relative block overflow-hidden rounded-md shadow-sm transition-shadow duration-150 hover:shadow-md ${aspectClass[aspect]} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-primary-900/95 via-primary-900/45 to-primary-900/5 transition-colors duration-300 group-hover:from-primary-900"
      />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-5">
        <h3 className="text-h3 font-semibold text-text-invert">{title}</h3>
        {text ? <p className="text-small text-slate-200">{text}</p> : null}
      </div>
    </Wrapper>
  );
}
