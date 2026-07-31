import Image from "next/image";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { empresa } from "@/content/empresa";

type DestacadoCardProps = {
  nombre: string;
  descripcion: string;
  image: string;
  /**
   * true para vista previa con una imagen recién elegida en el panel
   * (URL `blob:` local, que el optimizador de imágenes de Next no puede
   * procesar). En el sitio público queda siempre en false.
   */
  unoptimized?: boolean;
};

/**
 * Tarjeta del carrusel de "Productos destacados" (`/emerson`). Extraída de
 * `ProductosDestacados.tsx` para poder reusarla tal cual en la vista previa
 * del panel (`/admin/destacados`) — ver docs/plan-panel-admin.md punto 7.
 */
export function DestacadoCard({ nombre, descripcion, image, unoptimized = false }: DestacadoCardProps) {
  const mensaje = encodeURIComponent(`Hola, quería consultar sobre ${nombre}`);

  return (
    <div
      data-card
      className="flex w-[80%] shrink-0 snap-start flex-col overflow-hidden rounded-md border border-border bg-surface shadow-sm sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
    >
      <div className="relative aspect-[4/3] bg-white p-4">
        <Image
          src={image}
          alt={nombre}
          fill
          unoptimized={unoptimized}
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-h3 font-semibold text-text">{nombre}</h3>
        <p className="flex-1 text-small text-text-muted">{descripcion}</p>
        <a
          href={`https://wa.me/${empresa.whatsapp}?text=${mensaje}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Consultar por WhatsApp sobre ${nombre}`}
          className="mt-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-small font-semibold text-white transition-colors duration-150 hover:bg-[#1EBE5D]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Consultar por WhatsApp
        </a>
      </div>
    </div>
  );
}
