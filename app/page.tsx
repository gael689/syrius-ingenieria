import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

/**
 * Home provisional (Fase 1): valida tokens, tipografía y componentes base.
 * Se reemplaza por el Inicio real en la Fase 2 (hero, bloques de valor, etc.).
 */
export default function Home() {
  return (
    <>
      <Section>
        <div className="flex flex-col gap-6">
          <Badge>Fase 1 · Fundaciones</Badge>
          <SectionHeading
            eyebrow="Automatización · Instrumentación · Control de procesos"
            title="Soluciones de automatización e instrumentación para la industria"
            subtitle="Andamiaje listo: tokens de diseño, tipografía IBM Plex Sans, layout raíz, Header con navegación y Footer. El contenido real llega en las próximas fases."
          />
          <div className="flex flex-wrap gap-3">
            <Button href="/contacto" size="lg">
              Contactanos
            </Button>
            <Button href="/productos" size="lg" variant="secondary">
              Ver productos
            </Button>
          </div>
        </div>
      </Section>

      <Section variant="subtle">
        <SectionHeading
          eyebrow="Componentes base"
          title="Piezas reutilizables"
          subtitle="Container, Section, SectionHeading, Button, Card y Badge — la base sobre la que se construyen todas las secciones."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Representantes de Emerson",
            "Asesoramiento técnico",
            "Stock disponible",
          ].map((titulo) => (
            <Card key={titulo} interactive>
              <h3 className="text-h3 font-semibold">{titulo}</h3>
              <p className="mt-2 text-body text-text-muted">
                Tarjeta de ejemplo usando los tokens del sistema de diseño.
              </p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
