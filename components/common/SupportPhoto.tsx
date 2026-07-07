import Image from "next/image";

type SupportPhotoProps = {
  src: string;
  alt: string;
  className?: string;
};

/**
 * Foto atmosférica de ancho completo (sin texto encima), con tinte navy
 * sutil para leerse consistente con la paleta del sitio.
 */
export function SupportPhoto({ src, alt, className = "" }: SupportPhotoProps) {
  return (
    <div
      className={`relative aspect-[21/9] w-full overflow-hidden rounded-lg ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-primary-900/50 via-primary-900/10 to-transparent"
      />
    </div>
  );
}
