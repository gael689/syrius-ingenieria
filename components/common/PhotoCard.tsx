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
 * Card con foto (en vez de ícono): imagen con degradado navy + título
 * superpuesto, texto de apoyo debajo. Enlaza a `href` si se pasa.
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
      className={`group flex flex-col overflow-hidden rounded-md border border-border bg-surface shadow-sm transition-shadow duration-150 hover:shadow-md ${className}`}
    >
      <div className={`relative ${aspectClass[aspect]} w-full overflow-hidden`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-primary-900/75 via-primary-900/10 to-transparent"
        />
        <h3 className="absolute inset-x-0 bottom-0 p-4 text-h3 font-semibold text-text-invert">
          {title}
        </h3>
      </div>
      {text ? (
        <p className="p-4 text-small text-text-muted">{text}</p>
      ) : null}
    </Wrapper>
  );
}
