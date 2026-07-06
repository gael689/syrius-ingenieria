import { Icon } from "@/components/ui/Icon";

type IncluyeProps = {
  bullets: string[];
};

/**
 * Lista "qué incluye" del servicio, derivada del texto obligatorio (docs/06).
 */
export function Incluye({ bullets }: IncluyeProps) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {bullets.map((b) => (
        <li
          key={b}
          className="flex items-center gap-3 rounded-md border border-border bg-surface p-4"
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-50 text-primary">
            <Icon name="check" size={16} />
          </span>
          <span className="text-body text-text">{b}</span>
        </li>
      ))}
    </ul>
  );
}
