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
        <li key={b} className="flex items-center gap-2.5">
          <Icon name="check" size={18} className="shrink-0 text-primary" />
          <span className="text-body text-text">{b}</span>
        </li>
      ))}
    </ul>
  );
}
