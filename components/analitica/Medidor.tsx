"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { registrarEvento } from "@/lib/analitica/registrar";
import type { TipoEvento } from "@/lib/analitica/eventos";

function tipoDeLink(href: string): TipoEvento | null {
  if (href.startsWith("https://wa.me/")) return "whatsapp";
  if (href.startsWith("tel:")) return "telefono";
  if (href.startsWith("mailto:")) return "email";
  if (href.endsWith(".pdf")) return "brochure";
  if (/^https:\/\/([\w-]+\.)*emerson\.com\//.test(href)) return "catalogo";
  return null;
}

/**
 * Mide páginas vistas y clicks de contacto de todo el sitio público. Escucha
 * los clicks en un solo lugar, así un botón nuevo de WhatsApp o teléfono
 * queda medido sin tocarlo.
 */
export function Medidor() {
  const pathname = usePathname();

  useEffect(() => {
    registrarEvento("visita");
  }, [pathname]);

  useEffect(() => {
    function alHacerClick(e: MouseEvent) {
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      const tipo = link ? tipoDeLink(link.href) : null;
      if (tipo) registrarEvento(tipo);
    }
    // En captura: se registra aunque el componente frene la propagación.
    document.addEventListener("click", alHacerClick, true);
    return () => document.removeEventListener("click", alHacerClick, true);
  }, []);

  return null;
}
