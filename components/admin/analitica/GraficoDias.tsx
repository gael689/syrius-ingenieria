import type { DiaAnalitica } from "@/lib/cms/analitica";

/** "2026-12-23" → "23/12" */
const corto = (dia: string) => dia.slice(5).split("-").reverse().join("/");

const plural = (n: number, uno: string, muchos: string) => `${n} ${n === 1 ? uno : muchos}`;

/** Barras de visitas por día. Al pasar el mouse (o con Tab) se ve el detalle del día. */
export function GraficoDias({ dias }: { dias: DiaAnalitica[] }) {
  const maximo = Math.max(...dias.map((d) => d.visitas), 1);

  return (
    <figure className="rounded-lg border-2 border-border bg-surface p-5">
      <figcaption className="text-xl font-semibold text-text">Visitas por día</figcaption>
      <div className="mt-8 flex gap-3">
        <div className="flex h-48 w-8 shrink-0 flex-col justify-between text-right text-small leading-none text-text-muted">
          <span>{maximo}</span>
          <span>0</span>
        </div>
        <div className="flex h-48 min-w-0 flex-1 items-end gap-0.5 border-b border-t border-border">
          {dias.map((d, i) => (
            <div
              key={d.dia}
              tabIndex={0}
              role="img"
              aria-label={`${corto(d.dia)}: ${plural(d.visitas, "visita", "visitas")}, ${plural(d.contactos, "contacto", "contactos")}`}
              className="group relative flex h-full min-w-0 flex-1 items-end justify-center hover:bg-primary-50 focus-visible:bg-primary-50 focus-visible:outline-none"
            >
              <span
                className="w-full max-w-6 rounded-t-[4px] bg-primary"
                style={{ height: `${(d.visitas / maximo) * 100}%` }}
              />
              <span
                className={`pointer-events-none absolute top-1 z-10 hidden whitespace-nowrap rounded-sm bg-primary-900 px-3 py-2 text-small text-text-invert shadow-md group-hover:block group-focus-visible:block ${
                  i < dias.length / 2 ? "left-0" : "right-0"
                }`}
              >
                <strong>{corto(d.dia)}</strong> · {plural(d.visitas, "visita", "visitas")} ·{" "}
                {plural(d.contactos, "contacto", "contactos")}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex justify-between pl-11 text-small text-text-muted">
        <span>{corto(dias[0].dia)}</span>
        <span>{corto(dias[dias.length - 1].dia)}</span>
      </div>
      <details className="mt-4">
        <summary className="cursor-pointer text-base font-semibold text-primary">Ver los números en una tabla</summary>
        <table className="mt-3 w-full max-w-md text-left text-base">
          <thead className="text-text-muted">
            <tr>
              <th scope="col" className="py-1 font-medium">Día</th>
              <th scope="col" className="py-1 text-right font-medium">Visitas</th>
              <th scope="col" className="py-1 text-right font-medium">Contactos</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {[...dias].reverse().map((d) => (
              <tr key={d.dia} className="border-t border-border">
                <td className="py-1">{corto(d.dia)}</td>
                <td className="py-1 text-right">{d.visitas}</td>
                <td className="py-1 text-right">{d.contactos}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
