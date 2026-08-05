"use server";

import { z } from "zod";
import { getResendEnv } from "@/lib/mail/resend";
import { ok, error, type ResultadoAccion } from "@/lib/cms/types";

const esquemaConsulta = z.object({
  nombre: z.string().trim().min(1, "Ingresá tu nombre."),
  telefono: z.string().trim().optional(),
  email: z.string().trim().email("Ingresá un email válido."),
  empresa: z.string().trim().optional(),
  asunto: z.string().trim().min(1, "Ingresá un asunto."),
  consulta: z.string().trim().min(1, "Contanos tu consulta."),
});

export type ConsultaContacto = z.infer<typeof esquemaConsulta>;

/**
 * Envía la consulta del formulario de contacto (app/(site)/contacto) por
 * mail a CONTACT_TO_EMAIL. El visitante llega por "replyTo": contestar el
 * mail responde directo a su casilla, no a la de pruebas de Resend.
 */
export async function enviarConsultaContacto(valores: ConsultaContacto): Promise<ResultadoAccion> {
  const parsed = esquemaConsulta.safeParse(valores);
  if (!parsed.success) {
    return error(parsed.error.issues[0]?.message ?? "Revisá los datos del formulario.");
  }
  const { nombre, telefono, email, empresa, asunto, consulta } = parsed.data;

  let resend: ReturnType<typeof getResendEnv>["resend"];
  let to: string;
  try {
    ({ resend, to } = getResendEnv());
  } catch {
    return error("El envío de mails no está disponible en este momento. Probá de nuevo más tarde.");
  }

  const { error: envioError } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL ?? "Syrius Ingeniería SRL <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `[Formulario web] ${asunto}`,
    text: [
      "Este mensaje llegó a través del formulario de contacto de syriusingenieria.com.ar.",
      "Para responderle a quien consultó, contestá este mismo mail: llega directo a su casilla.",
      "",
      `Nombre: ${nombre}`,
      telefono ? `Teléfono: ${telefono}` : null,
      `Email: ${email}`,
      empresa ? `Empresa: ${empresa}` : null,
      `Asunto: ${asunto}`,
      "",
      consulta,
    ]
      .filter((linea): linea is string => Boolean(linea))
      .join("\n"),
  });

  if (envioError) {
    return error("No se pudo enviar la consulta. Probá de nuevo en unos minutos.");
  }
  return ok(undefined);
}
