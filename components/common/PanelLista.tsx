import { Icon } from "@/components/ui/Icon";

/** Recuadro con un título y una lista de puntos con tilde. */
export function PanelLista({ titulo, texto, items }: { titulo: string; texto?: string; items: string[] }) {
  return (
    <div className="rounded-md border border-border bg-surface p-6 shadow-sm md:p-8">
      <h2 className="text-h3 font-semibold text-text md:text-h2">{titulo}</h2>
      {texto ? <p className="mt-2 text-body text-text-muted">{texto}</p> : null}
      <ul className="mt-5 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-body text-text">
            <Icon name="check" size={18} className="mt-1 shrink-0 text-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
