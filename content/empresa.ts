/**
 * Datos institucionales y de contacto centralizados. Se usan en Header, Footer,
 * página de Contacto y metadata. Mantener consistencia NAP (nombre, dirección,
 * teléfono) entre todos los lugares.
 *
 * TODO: completar con datos reales de Syrius (docs/07 los deja pendientes).
 */
export const empresa = {
  nombre: "Syrius Ingeniería S.R.L.",
  nombreCorto: "Syrius Ingeniería",
  descripcionBreve: "Representantes de Emerson en Bahía Blanca.",
  tagline:
    "Soluciones de automatización, instrumentación y control de procesos para la industria.",
  ciudad: "Bahía Blanca, Buenos Aires, Argentina",
  direccion: "Chile 542, B8000DQL Bahía Blanca, Provincia de Buenos Aires",
  // TODO: completar con los datos reales (docs/07 los deja pendientes).
  telefono: "",
  email: "",
  whatsapp: "", // solo dígitos, formato internacional (ej. 5492911234567)
  linkedin: "https://www.linkedin.com/company/syrius-ingenieria-srl/posts/?feedView=all",
  mapaUrl: "https://maps.app.goo.gl/qgpJWdqHkuttvbRa6",
  mapaEmbedUrl:
    "https://www.google.com/maps?q=SYRIUS+Ingenier%C3%ADa+SRL,+Chile+542,+B8000DQL+Bah%C3%ADa+Blanca,+Provincia+de+Buenos+Aires&output=embed",
  emersonUrl: "https://www.emerson.com/es/corporate",
} as const;
