import { Resend } from "resend";

/**
 * Lee las credenciales de Resend de las variables de entorno. Hasta que el
 * dominio syriusingenieria.com.ar esté verificado en Resend, el "from" usa
 * el dominio de pruebas (`onboarding@resend.dev`) — ver CONTACT_FROM_EMAIL.
 */
export function getResendEnv() {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    throw new Error(
      "El envío de mails todavía no está conectado: faltan RESEND_API_KEY y/o CONTACT_TO_EMAIL."
    );
  }

  return { resend: new Resend(apiKey), to };
}
