"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/contact/ContactForm";

/** Formulario con el asunto ya cargado cuando se llega desde un producto o servicio. */
export function ContactFormDesdeUrl() {
  const tema = useSearchParams().get("consulta")?.slice(0, 120);
  return <ContactForm asuntoInicial={tema ? `Cotización: ${tema}` : undefined} />;
}
