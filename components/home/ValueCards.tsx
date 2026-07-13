import { StatementPanel } from "@/components/common/StatementPanel";
import { porQueSyrius } from "@/content/home";

/**
 * Bloque institucional "Por qué Syrius": mismo `StatementPanel` reutilizado
 * en Empresa/Emerson (autocontenido). `id` para el CTA del Hero.
 */
export function ValueCards() {
  return (
    <StatementPanel
      id="por-que-syrius"
      titulo={porQueSyrius.titulo}
      parrafos={[...porQueSyrius.parrafos]}
    />
  );
}
