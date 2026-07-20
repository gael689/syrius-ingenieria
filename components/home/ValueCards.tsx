import { StatementPanel } from "@/components/common/StatementPanel";
import { EmersonBadge } from "@/components/common/EmersonBadge";
import { porQueSyrius } from "@/content/home";

/**
 * Bloque institucional "Por qué Syrius": mismo `StatementPanel` reutilizado
 * en Empresa/Emerson (autocontenido). `id` para el CTA del Hero. El logo de
 * Emerson a color (fondo claro, buen contraste) refuerza el último párrafo,
 * que ya menciona el respaldo de Emerson Automation Solutions.
 */
export function ValueCards() {
  return (
    <StatementPanel
      id="por-que-syrius"
      titulo={porQueSyrius.titulo}
      parrafos={[...porQueSyrius.parrafos]}
    >
      <EmersonBadge size="lg" />
    </StatementPanel>
  );
}
