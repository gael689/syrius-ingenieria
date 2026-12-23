import { empresa } from "@/content/empresa";

/** Link a Contacto con el asunto ya cargado (ver ContactFormDesdeUrl). */
export function linkCotizacion(tema: string): string {
  return `/contacto?consulta=${encodeURIComponent(tema)}`;
}

/** Link de WhatsApp con el mensaje ya escrito. */
export function linkWhatsApp(tema: string): string {
  return `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(`Hola, quería consultar por ${tema}`)}`;
}
