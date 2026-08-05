/**
 * Preguntas frecuentes (docs/01, docs/05, docs/06).
 *
 * Cumplen dos funciones: responden lo que el cliente igual pregunta por
 * teléfono, y le dan a los buscadores y a los asistentes de IA respuestas
 * directas y citables sobre qué hace Syrius (ver `INFORME-SEO-GEO.md`).
 *
 * ⚠️ Regla al editar: cada respuesta se declara además como dato estructurado
 * (`FAQPage`), y Google exige que ese dato coincida con lo que se ve en la
 * página. No agregar acá nada que no sea verificable.
 */

export type PreguntaFrecuente = { pregunta: string; respuesta: string };

export const faq: PreguntaFrecuente[] = [
  {
    pregunta: "¿SYRIUS Ingeniería es representante de EMERSON?",
    respuesta:
      "Sí. SYRIUS Ingeniería SRL es representante de EMERSON Automation Solutions en Bahía Blanca y la región. Acercamos su tecnología de automatización, válvulas e instrumentación a la industria de la zona, con asesoramiento técnico y soporte local.",
  },
  {
    pregunta: "¿Qué marcas de EMERSON representan?",
    respuesta:
      "Trabajamos con Fisher (válvulas de control), Rosemount (instrumentación de medición), Micro Motion (caudalímetros Coriolis), Crosby y Anderson Greenwood (válvulas de seguridad y alivio), Bettis y Biffi (actuadores) y Keystone (válvulas de mariposa), entre otras marcas del portafolio de EMERSON.",
  },
  {
    pregunta: "¿Tienen stock disponible o hay que pedir todo a fábrica?",
    respuesta:
      "Contamos con stock de diversos productos, listos para entrega. No todo se pide a fábrica: consultanos por lo que necesitás y te confirmamos la disponibilidad inmediata, para reducir los tiempos de entrega de tu proyecto.",
  },
  {
    pregunta: "¿Hacen mantenimiento y reparación de válvulas?",
    respuesta:
      "Sí. Contamos con taller propio para válvulas de control, válvulas de seguridad, actuadores y accesorios. Realizamos diagnóstico, mantenimiento, reparación, calibración, pruebas y certificación, para reducir tiempos de parada y extender la vida útil de los equipos.",
  },
  {
    pregunta: "¿Realizan calibración de instrumentos?",
    respuesta:
      "Sí. Ofrecemos servicios integrales para instrumentos de proceso: instalación, configuración, calibración, verificación y mantenimiento, para asegurar mediciones precisas y mayor confiabilidad operativa en aplicaciones industriales críticas.",
  },
  {
    pregunta: "¿A qué zona llegan con sus servicios?",
    respuesta:
      "Trabajamos en Bahía Blanca y la zona, acompañando a plantas industriales de la región. Si tu planta está fuera del área, escribinos igual y lo evaluamos.",
  },
  {
    pregunta: "¿Trabajan con marcas que no sean EMERSON?",
    respuesta:
      "Nuestra especialidad es el portafolio de EMERSON: Fisher, Rosemount, Micro Motion, Crosby, Anderson Greenwood, Bettis, Keystone y Biffi, entre otras. Si tenés un equipo de otra marca, consultanos y te orientamos sobre cómo podemos ayudarte.",
  },
  {
    pregunta: "¿A qué industrias les prestan servicio?",
    respuesta:
      "Acompañamos a plantas de Oil & Gas, petroquímica, química, energía, alimentos y tratamiento de agua, entre otras aplicaciones industriales de la región.",
  },
  {
    pregunta: "¿Dónde están ubicados y desde cuándo trabajan?",
    respuesta:
      "Estamos en Chile 542, Bahía Blanca, Provincia de Buenos Aires, y trabajamos con la industria desde 2002, con más de 20 años de trayectoria en automatización, instrumentación y control de procesos.",
  },
];
