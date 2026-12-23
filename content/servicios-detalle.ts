import type { PreguntaFrecuente } from "@/content/faq";

/**
 * Contenido de apoyo de cada página de servicio (/servicios/[slug]). El título
 * y el texto obligatorio (docs/06) siguen saliendo de la base, tal cual.
 *
 * ⚠️ No describir cómo se resuelve un trabajo ni publicar casos: el cliente no
 * quiere darle esa información a la competencia.
 */
export type ServicioDetalle = {
  /** H1 de la página. */
  tituloPagina: string;
  tituloSeo: string;
  descripcionSeo: string;
  lead: string;
  imagen: string;
  imagenAlt: string;
  fotos?: { src: string; alt: string }[];
  /** Situaciones en las que conviene llamar. */
  cuando: string[];
  /** Equipos que se atienden. */
  equipos: { titulo: string; texto: string; href?: string }[];
  preguntas: PreguntaFrecuente[];
};

const VALVULAS = "/productos/elementos-finales-de-control";
const MEDICION = "/productos/instrumentos-de-medicion";

export const serviciosDetalle: Record<string, ServicioDetalle> = {
  "mantenimiento-valvulas": {
    tituloPagina: "Reparación y mantenimiento de válvulas industriales",
    tituloSeo: "Reparación de válvulas industriales en Bahía Blanca",
    descripcionSeo:
      "Taller propio en Bahía Blanca para reparación, mantenimiento, calibración y prueba de válvulas de control, válvulas de seguridad y actuadores.",
    lead: "Taller propio en Bahía Blanca para válvulas de control, válvulas de seguridad, actuadores y accesorios.",
    imagen: "/images/servicios/servicios.jpg",
    imagenAlt: "Taller de SYRIUS Ingeniería con válvulas de control y herramental",
    fotos: [
      { src: "/images/servicios/taller-valvulas.jpg", alt: "Dos válvulas de control Fisher con actuador neumático en el taller de SYRIUS Ingeniería" },
      { src: "/images/servicios/taller-fisher.jpg", alt: "Válvula Fisher desarmada sobre la morsa durante una reparación" },
      { src: "/images/servicios/taller-valvulas-2.jpg", alt: "Válvula de control Fisher lista para prueba en el taller" },
    ],
    cuando: [
      "La válvula no cierra del todo o pierde",
      "El lazo oscila o la válvula responde tarde",
      "Hay una parada de planta programada",
      "El actuador no completa el recorrido",
    ],
    equipos: [
      { titulo: "Válvulas de control", texto: "Globo y rotativas, con su actuador y posicionador.", href: `${VALVULAS}/valvulas/control` },
      { titulo: "Válvulas de seguridad y alivio", texto: "De resorte y operadas por piloto.", href: "/servicios/valvulas-de-seguridad" },
      { titulo: "Actuadores y accesorios", texto: "Neumáticos, eléctricos e hidráulicos.", href: `${VALVULAS}/actuadores` },
    ],
    preguntas: [
      {
        pregunta: "¿Dónde reparan las válvulas?",
        respuesta: "En nuestro taller propio de Bahía Blanca. Si tu planta está en otra zona, escribinos y lo evaluamos.",
      },
      {
        pregunta: "¿Qué datos necesitan para presupuestar una reparación?",
        respuesta:
          "Marca, modelo y diámetro de la válvula, qué falla notaste y una foto de la placa. Si tenés una parada programada, contanos la fecha.",
      },
      {
        pregunta: "¿Trabajan solo con válvulas EMERSON?",
        respuesta:
          "Nuestra especialidad es el portafolio de EMERSON: Fisher, Crosby, Anderson Greenwood, Keystone, Bettis y Biffi, entre otras. Si tenés un equipo de otra marca, consultanos.",
      },
    ],
  },
  "valvulas-de-seguridad": {
    tituloPagina: "Calibración de válvulas de seguridad y alivio",
    tituloSeo: "Calibración de válvulas de seguridad en Bahía Blanca",
    descripcionSeo:
      "Mantenimiento, calibración, pruebas y certificación de válvulas de seguridad y alivio en Bahía Blanca. Representantes de Crosby y Anderson Greenwood.",
    lead: "Mantenimiento, calibración, pruebas y certificación en nuestro taller de Bahía Blanca.",
    imagen: "/images/productos/valvulas-seguridad.jpg",
    imagenAlt: "Válvula de seguridad y alivio de presión",
    cuando: [
      "Se acerca el vencimiento de la calibración",
      "La válvula pierde o abrió fuera de su presión de ajuste",
      "Hay una parada de planta programada",
      "Cambiaron las condiciones del proceso",
    ],
    equipos: [
      { titulo: "Válvulas de resorte", texto: "Como la línea Crosby J-Series.", href: `${VALVULAS}/valvulas/seguridad-alivio` },
      { titulo: "Válvulas operadas por piloto", texto: "Como las de Anderson Greenwood.", href: `${VALVULAS}/valvulas/seguridad-alivio` },
      { titulo: "Equipos nuevos", texto: "Si la válvula no se puede recuperar, te ayudamos a elegir el reemplazo.", href: `${VALVULAS}/valvulas/seguridad-alivio` },
    ],
    preguntas: [
      {
        pregunta: "¿Cada cuánto hay que calibrar una válvula de seguridad?",
        respuesta:
          "Depende del equipo que protege, del fluido y de la normativa que se aplique en tu planta. Si nos contás tu caso, te orientamos.",
      },
      {
        pregunta: "¿Qué datos necesitan para presupuestar?",
        respuesta: "Marca, modelo, medida, presión de ajuste (set) y fluido. Con una foto de la placa alcanza para empezar.",
      },
      {
        pregunta: "¿Entregan certificado?",
        respuesta: "Sí, el servicio incluye pruebas y certificación. Contanos qué documentación te piden y lo vemos antes de empezar.",
      },
    ],
  },
  instrumentos: {
    tituloPagina: "Calibración y mantenimiento de instrumentos",
    tituloSeo: "Calibración de instrumentos industriales en Bahía Blanca",
    descripcionSeo:
      "Instalación, configuración, calibración, verificación y mantenimiento de instrumentos de presión, temperatura, caudal y nivel en Bahía Blanca.",
    lead: "Instalación, configuración, calibración y verificación de instrumentos de proceso.",
    imagen: "/images/servicios/instrumentos.jpg",
    imagenAlt: "Instrumentos de medición de proceso",
    fotos: [
      { src: "/images/servicios/banco-pruebas.jpg", alt: "Banco de prueba y calibración de instrumentos en el taller de SYRIUS Ingeniería" },
    ],
    cuando: [
      "La medición no coincide con la realidad del proceso",
      "Hay que cumplir un plan de calibración",
      "Vas a poner en marcha instrumentos nuevos",
      "Un instrumento da lecturas inestables",
    ],
    equipos: [
      { titulo: "Presión y nivel", texto: "Transmisores de presión, presión diferencial y nivel.", href: `${MEDICION}/presion` },
      { titulo: "Temperatura", texto: "Transmisores y sensores de temperatura.", href: `${MEDICION}/temperatura` },
      { titulo: "Caudal", texto: "Caudalímetros Coriolis y magnéticos.", href: `${MEDICION}/caudal` },
    ],
    preguntas: [
      {
        pregunta: "¿Qué diferencia hay entre calibrar y verificar?",
        respuesta:
          "Verificar es comprobar si el instrumento mide dentro de la tolerancia. Calibrar es compararlo con un patrón y documentar la diferencia, para ajustarlo si hace falta.",
      },
      {
        pregunta: "¿Qué datos necesitan para presupuestar?",
        respuesta: "Tipo de instrumento, marca, modelo, rango y cantidad. Si tenés un listado de la planta, mandalo directamente.",
      },
    ],
  },
  ingenieria: {
    tituloPagina: "Ingeniería en automatización, control e instrumentación",
    tituloSeo: "Soluciones de ingeniería industrial en Bahía Blanca",
    descripcionSeo:
      "Soluciones de ingeniería en Bahía Blanca: proyectos de automatización, control e instrumentación, desde la ingeniería conceptual hasta la puesta en marcha.",
    lead: "Desde la ingeniería conceptual hasta la puesta en marcha.",
    imagen: "/images/servicios/ingenieria.jpg",
    imagenAlt: "Ingeniería para plantas industriales",
    cuando: [
      "Vas a ampliar o modernizar una planta",
      "Necesitás seleccionar válvulas o instrumentos",
      "Querés automatizar una operación manual",
      "Tenés que especificar equipos para una compra",
    ],
    equipos: [
      { titulo: "Elementos finales de control", texto: "Válvulas, actuadores, reguladores y posicionadores.", href: VALVULAS },
      { titulo: "Instrumentos de medición", texto: "Caudal, presión, temperatura, nivel y analítica.", href: MEDICION },
      { titulo: "Automatización", texto: "Integración de actuadores, posicionadores y control.", href: "/servicios/automatizacion" },
    ],
    preguntas: [
      {
        pregunta: "¿Pueden participar en una parte del proyecto?",
        respuesta: "Sí. Podés consultarnos por el proyecto completo o por una etapa puntual, como la selección de equipos o la puesta en marcha.",
      },
      {
        pregunta: "¿Con qué industrias trabajan?",
        respuesta: "Oil & Gas, petroquímica, química, energía, alimentos y tratamiento de agua, entre otras.",
      },
    ],
  },
  automatizacion: {
    tituloPagina: "Automatización de válvulas y procesos industriales",
    tituloSeo: "Automatización industrial en Bahía Blanca",
    descripcionSeo:
      "Automatización de válvulas y procesos en Bahía Blanca: actuadores Bettis, EIM y Fisher, posicionadores digitales FIELDVUE y sistemas de control.",
    lead: "Actuadores, posicionadores digitales y control para operar la planta con más información.",
    imagen: "/images/productos/automatizacion.jpg",
    imagenAlt: "Automatización de procesos industriales",
    cuando: [
      "Todavía operás válvulas a mano",
      "Necesitás conocer el estado de una válvula a distancia",
      "Querés anticipar fallas antes de una parada",
      "Tenés que sumar funciones de seguridad (SIS)",
    ],
    equipos: [
      { titulo: "Actuadores", texto: "Eléctricos, neumáticos e hidráulicos.", href: `${VALVULAS}/actuadores` },
      { titulo: "Posicionadores digitales", texto: "Línea FIELDVUE, con diagnóstico en línea.", href: `${VALVULAS}/instrumentacion/posicionadores` },
      { titulo: "Software", texto: "AMS Device Manager y ValveLink.", href: `${VALVULAS}/instrumentacion/software` },
    ],
    preguntas: [
      {
        pregunta: "¿Se pueden automatizar válvulas que ya están instaladas?",
        respuesta: "En muchos casos sí. Pasanos marca, modelo y diámetro de la válvula y evaluamos qué actuador le corresponde.",
      },
      {
        pregunta: "¿Qué diferencia hay entre un actuador y un posicionador?",
        respuesta: "El actuador es el que mueve la válvula. El posicionador controla que quede exactamente en la posición pedida.",
      },
    ],
  },
};

/**
 * Página que no es uno de los servicios del panel, sino el detalle de uno de
 * ellos (Mantenimiento de Válvulas). Por eso su texto vive acá.
 */
export const paginasPropias: Record<string, { titulo: string; texto: string; bullets: string[] }> = {
  "valvulas-de-seguridad": {
    titulo: "Válvulas de Seguridad",
    texto:
      "Una válvula de seguridad protege equipos y personas cuando todo lo demás falla. En SYRIUS Ingeniería SRL realizamos el mantenimiento, la calibración, las pruebas y la certificación, y somos representantes de EMERSON Automation Solutions, con las marcas Crosby y Anderson Greenwood.",
    bullets: ["Diagnóstico", "Mantenimiento y reparación", "Calibración", "Pruebas y certificación"],
  },
};
