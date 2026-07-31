import Image from "next/image";

export type FotoServicio = { src: string; alt: string };

/** Cuántas columnas usar según cuántas fotos hay (Tailwind no admite clases armadas en runtime). */
const columnas: Record<number, string> = {
  1: "max-w-sm",
  2: "max-w-2xl sm:grid-cols-2",
  3: "max-w-4xl sm:grid-cols-3",
};

/**
 * Fotos reales del taller de SYRIUS dentro de una sección de Servicios.
 * Son fotos de trabajo (verticales, tomadas en planta), así que van en 3/4
 * y con el mismo tratamiento sobrio del resto: borde suave y sombra al
 * hover, sin texto encima — acá la foto es la prueba del servicio, no una
 * tarjeta que lleve a otro lado.
 */
export function FotosServicio({ fotos }: { fotos: FotoServicio[] }) {
  return (
    <div
      className={`mx-auto mt-12 grid gap-4 ${columnas[fotos.length] ?? "max-w-4xl sm:grid-cols-3"}`}
    >
      {fotos.map((foto) => (
        <div
          key={foto.src}
          className="relative aspect-[3/4] overflow-hidden rounded-md border border-border/60 shadow-sm transition-shadow duration-200 hover:shadow-md"
        >
          <Image
            src={foto.src}
            alt={foto.alt}
            fill
            sizes="(max-width: 640px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
