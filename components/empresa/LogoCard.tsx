import Image from "next/image";
import { Reveal } from "@/components/common/Reveal";

type LogoCardProps = {
  nombre: string;
  logo: string;
  invertir?: boolean;
  /** Multiplicador sobre el tamaño base del logo (la tarjeta no cambia de tamaño). */
  escala?: number;
  delayMs?: number;
  /** true para vista previa con un logo recién elegido en el panel (URL `blob:` local). */
  unoptimized?: boolean;
};

/**
 * Tarjeta de logo: fondo blanco parejo para todas (algunos logos ya vienen
 * con fondo blanco propio, otros son transparentes o blancos pensados para
 * fondos oscuros — la tarjeta blanca + `invertir` los empareja a todos en
 * el mismo tratamiento visual). Extraída de `Clientes.tsx` para reusarla en
 * la vista previa del panel (`/admin/clientes`).
 */
export function LogoCard({
  nombre,
  logo,
  invertir,
  escala = 1,
  delayMs = 0,
  unoptimized = false,
}: LogoCardProps) {
  /*
   * El logo se limita por alto Y por ancho, en porcentaje de la tarjeta: un
   * tope solo de altura hace que los logos apaisados (TGS, Trafigura) se vean
   * mucho más chicos que los cuadrados con la misma altura. `h-auto w-auto`
   * es necesario para que los atributos width/height del <img> no fijen el
   * tamaño y manden los topes de abajo.
   */
  const topeAlto = Math.min(46 * escala, 100);
  const topeAncho = Math.min(64 * escala, 100);

  return (
    <Reveal delayMs={delayMs}>
      <div className="flex aspect-[3/2] items-center justify-center rounded-md border border-border bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-5">
        <Image
          src={logo}
          alt={nombre}
          width={320}
          height={160}
          unoptimized={unoptimized}
          style={{ maxHeight: `${topeAlto}%`, maxWidth: `${topeAncho}%` }}
          className={`h-auto w-auto object-contain ${invertir ? "invert" : ""}`}
        />
      </div>
    </Reveal>
  );
}
