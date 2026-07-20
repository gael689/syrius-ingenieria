import Link from "next/link";
import { empresa } from "@/content/empresa";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

/**
 * Botón flotante de WhatsApp. Se renderiza explícitamente desde cada page.tsx
 * que lo necesita (Inicio, Empresa) en vez de detectar la ruta con JS.
 */
export function WhatsAppFab() {
  if (!empresa.whatsapp) return null;

  return (
    <Link
      href={`https://wa.me/${empresa.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5D] md:bottom-8 md:right-8"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </Link>
  );
}
