import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { linkCotizacion, linkWhatsApp } from "@/lib/contacto";

/** Par de acciones de contacto que ya llevan cargado de qué se está consultando. */
export function BotonesConsulta({ tema, className = "" }: { tema: string; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <Button href={linkCotizacion(tema)} size="lg">
        Pedir cotización
      </Button>
      <Button href={linkWhatsApp(tema)} target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
        <WhatsAppIcon className="h-5 w-5" />
        Consultar por WhatsApp
      </Button>
    </div>
  );
}
