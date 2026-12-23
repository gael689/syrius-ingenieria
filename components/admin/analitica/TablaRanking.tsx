import type { FilaAnalitica } from "@/lib/cms/analitica";

/** Ranking (páginas, orígenes o dispositivos) con sus visitas y contactos. */
export function TablaRanking({
  titulo,
  explicacion,
  columna,
  filas,
}: {
  titulo: string;
  explicacion: string;
  columna: string;
  filas: FilaAnalitica[];
}) {
  return (
    <section className="rounded-lg border-2 border-border bg-surface p-5">
      <h2 className="text-xl font-semibold text-text">{titulo}</h2>
      <p className="mt-1 text-base text-text-muted">{explicacion}</p>
      <table className="mt-4 w-full text-left text-base">
        <thead className="text-text-muted">
          <tr>
            <th scope="col" className="py-2 font-medium">{columna}</th>
            <th scope="col" className="py-2 pl-3 text-right font-medium">Visitas</th>
            <th scope="col" className="py-2 pl-3 text-right font-medium">Contactos</th>
          </tr>
        </thead>
        <tbody>
          {filas.map((f) => (
            <tr key={f.nombre} className="border-t border-border">
              <td className="py-2 [overflow-wrap:anywhere]">{f.nombre}</td>
              <td className="py-2 pl-3 text-right tabular-nums">{f.visitas}</td>
              <td className="py-2 pl-3 text-right font-semibold tabular-nums">{f.contactos}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
