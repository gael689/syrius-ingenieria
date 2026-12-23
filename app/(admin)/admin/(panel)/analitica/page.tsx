import type { Metadata } from "next";
import Link from "next/link";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { GraficoDias } from "@/components/admin/analitica/GraficoDias";
import { TablaRanking } from "@/components/admin/analitica/TablaRanking";
import { TarjetaDato } from "@/components/admin/analitica/TarjetaDato";
import { getResumenAnalitica } from "@/lib/cms/analitica";

export const metadata: Metadata = { title: "Analítica" };

const PERIODOS = [7, 30, 90];

const NOMBRE_PAGINA: Record<string, string> = { "/": "Inicio" };

export default async function AnaliticaPage({
  searchParams,
}: {
  searchParams: Promise<{ dias?: string }>;
}) {
  const pedido = Number((await searchParams).dias);
  const dias = PERIODOS.includes(pedido) ? pedido : 30;
  const resumen = await getResumenAnalitica(dias);

  return (
    <div>
      <EncabezadoPantalla
        titulo="Analítica"
        explicacion="Cuánta gente entra al sitio, de dónde viene y cuántos intentan contactarse. No cuenta los navegadores desde los que se entró a este panel."
        acciones={
          <nav aria-label="Período" className="flex gap-2">
            {PERIODOS.map((p) => (
              <Link
                key={p}
                href={`/admin/analitica?dias=${p}`}
                aria-current={p === dias ? "page" : undefined}
                className={`flex min-h-12 items-center rounded-md border-2 border-primary px-4 text-base font-semibold ${
                  p === dias ? "bg-primary text-text-invert" : "text-primary hover:bg-primary-50"
                }`}
              >
                {p} días
              </Link>
            ))}
          </nav>
        }
      />

      {!resumen ? (
        <p className="rounded-lg border-2 border-border bg-surface p-6 text-lg text-text">
          No se pudieron leer los datos. Si es la primera vez que entrás, falta activar la analítica
          en la base de datos. Avisale a quien mantiene el sitio.
        </p>
      ) : resumen.visitas === 0 ? (
        <p className="rounded-lg border-2 border-border bg-surface p-6 text-lg text-text">
          Todavía no hay visitas registradas en estos {dias} días. Van a ir apareciendo solas.
        </p>
      ) : (
        <div className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <TarjetaDato
              nombre="Visitas"
              valor={String(resumen.visitas)}
              detalle={`${resumen.paginas_vistas} páginas vistas`}
            />
            <TarjetaDato
              nombre="Visitas que buscaron contactarse"
              valor={String(resumen.visitas_con_contacto)}
              detalle={`${((resumen.visitas_con_contacto / resumen.visitas) * 100).toLocaleString("es-AR", { maximumFractionDigits: 1 })} % del total`}
            />
            <TarjetaDato
              nombre="Clicks en WhatsApp"
              valor={String(resumen.por_tipo.whatsapp ?? 0)}
              detalle={`${resumen.por_tipo.telefono ?? 0} en teléfono · ${resumen.por_tipo.email ?? 0} en email`}
            />
            <TarjetaDato
              nombre="Formularios enviados"
              valor={String(resumen.por_tipo.formulario ?? 0)}
              detalle={`${resumen.por_tipo.brochure ?? 0} descargas del brochure · ${resumen.por_tipo.catalogo ?? 0} salidas a EMERSON`}
            />
          </div>

          <GraficoDias dias={resumen.por_dia} />

          <TablaRanking
            titulo="Páginas"
            explicacion="Las más vistas, y cuántos contactos salieron de cada una."
            columna="Página"
            filas={resumen.paginas.map((f) => ({ ...f, nombre: NOMBRE_PAGINA[f.nombre] ?? f.nombre }))}
          />

          <div className="grid gap-5 xl:grid-cols-2">
            <TablaRanking
              titulo="De dónde vienen"
              explicacion="El sitio desde el que llegaron."
              columna="Origen"
              filas={resumen.origenes}
            />
            <TablaRanking
              titulo="Dispositivos"
              explicacion="Con qué navegan."
              columna="Dispositivo"
              filas={resumen.dispositivos}
            />
          </div>
        </div>
      )}
    </div>
  );
}
