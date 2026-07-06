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
  // TODO: reemplazar por los datos reales.
  direccion: "Bahía Blanca, Buenos Aires, Argentina",
  telefono: "",
  email: "",
  whatsapp: "", // solo dígitos, formato internacional (ej. 5492911234567)
  linkedin: "https://www.linkedin.com/company/syrius-ingenieria-srl/",
  mapaUrl: "https://maps.app.goo.gl/qgpJWdqHkuttvbRa6",
  emersonUrl: "https://www.emerson.com/es/corporate",
} as const;
