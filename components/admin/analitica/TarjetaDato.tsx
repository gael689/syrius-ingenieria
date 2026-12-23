/** Un número grande con su nombre y, si hace falta, una aclaración. */
export function TarjetaDato({ nombre, valor, detalle }: { nombre: string; valor: string; detalle?: string }) {
  return (
    <div className="rounded-lg border-2 border-border bg-surface p-5">
      <p className="text-base text-text-muted">{nombre}</p>
      <p className="mt-1 text-[2.25rem] font-bold leading-tight text-text">{valor}</p>
      {detalle ? <p className="mt-1 text-base text-text-muted">{detalle}</p> : null}
    </div>
  );
}
