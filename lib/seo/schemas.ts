import { empresa } from "@/content/empresa";
import { SITE_URL, urlAbsoluta } from "@/lib/site";
import type { Categoria, Servicio } from "@/lib/cms/types";
import type { PreguntaFrecuente } from "@/content/faq";
import type { PaginaServicio } from "@/lib/cms/paginas-servicio";

/**
 * Constructores de los datos estructurados del sitio (schema.org).
 *
 * Todo lo que sale de acá tiene que ser verificable y estar visible en la
 * página correspondiente — ver el comentario de `components/seo/JsonLd.tsx`.
 * Los datos salen de `content/empresa.ts` (NAP) y de la base, así que se
 * mantienen solos cuando el cliente edita desde el panel.
 */

/** `@id` estables, para que los distintos bloques se referencien entre sí. */
export const ID_ORGANIZACION = `${SITE_URL}/#organizacion`;
export const ID_SITIO = `${SITE_URL}/#sitio`;

/**
 * La empresa. `LocalBusiness` (que es un subtipo de `Organization`) porque
 * Syrius atiende desde una dirección física en Bahía Blanca y eso es una
 * señal fuerte para búsquedas locales del rubro.
 */
export function schemaOrganizacion() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": ID_ORGANIZACION,
    name: empresa.nombre,
    legalName: "SYRIUS Ingeniería S.R.L.",
    url: SITE_URL,
    description: `${empresa.descripcionBreve} ${empresa.tagline}`,
    telephone: empresa.telefono,
    email: empresa.email,
    foundingDate: "2002",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Chile 542",
      addressLocality: "Bahía Blanca",
      addressRegion: "Buenos Aires",
      postalCode: "B8000DQL",
      addressCountry: "AR",
    },
    areaServed: [
      { "@type": "City", name: "Bahía Blanca" },
      { "@type": "State", name: "Provincia de Buenos Aires" },
      { "@type": "Country", name: "Argentina" },
    ],
    sameAs: [empresa.linkedin],
    // Las marcas que representa: es la relación que más se busca ("quién
    // representa a Emerson en Bahía Blanca") y conviene declararla explícita.
    brand: {
      "@type": "Brand",
      name: "EMERSON Automation Solutions",
      url: empresa.emersonUrl,
    },
    knowsAbout: [
      "Automatización industrial",
      "Válvulas de control",
      "Válvulas de seguridad y alivio",
      "Instrumentación de medición",
      "Control de procesos",
      "Calibración de instrumentos",
      "Mantenimiento de válvulas",
      "EMERSON Automation Solutions",
      "Fisher",
      "Rosemount",
      "Micro Motion",
      "Bettis",
      "Crosby",
      "Keystone",
    ],
  };
}

/** El sitio en sí, para que Google entienda la marca detrás del dominio. */
export function schemaSitio() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ID_SITIO,
    url: SITE_URL,
    name: empresa.nombre,
    inLanguage: "es-AR",
    publisher: { "@id": ID_ORGANIZACION },
  };
}

/** Miga de pan: le da a Google (y a los LLM) la jerarquía del árbol de Productos. */
export function schemaBreadcrumb(items: { nombre: string; ruta: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.nombre,
      item: urlAbsoluta(item.ruta),
    })),
  };
}

/** Una categoría hoja de Productos: es una línea de producto, no un SKU con precio. */
export function schemaCategoriaProducto(categoria: Categoria) {
  return {
    "@context": "https://schema.org",
    "@type": "ProductGroup",
    name: categoria.titulo_pagina,
    description: categoria.seo_desc ?? categoria.lead ?? undefined,
    url: urlAbsoluta(`/productos/${categoria.ruta}`),
    ...(categoria.imagen?.startsWith("/") ? { image: urlAbsoluta(categoria.imagen) } : {}),
    ...(categoria.marca ? { brand: { "@type": "Brand", name: categoria.marca } } : {}),
    category: "Automatización, instrumentación y control de procesos industriales",
    seller: { "@id": ID_ORGANIZACION },
  };
}

/** Una rama de Productos: un listado de sus subcategorías. */
export function schemaListaCategorias(nombre: string, hijos: Categoria[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: nombre,
    numberOfItems: hijos.length,
    itemListElement: hijos.map((hijo, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: hijo.nombre,
      url: urlAbsoluta(`/productos/${hijo.ruta}`),
    })),
  };
}

/**
 * Preguntas frecuentes. Es el bloque que más chance da de que un asistente de
 * IA cite al sitio, porque le entrega respuestas ya formuladas.
 *
 * ⚠️ Google exige que estas preguntas y respuestas estén **visibles** en la
 * misma página. Si se saca el componente `FAQ` de la página, hay que sacar
 * también este schema.
 */
export function schemaFaq(preguntas: PreguntaFrecuente[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas.map((item) => ({
      "@type": "Question",
      name: item.pregunta,
      acceptedAnswer: { "@type": "Answer", text: item.respuesta },
    })),
  };
}

/** La página propia de un servicio. */
export function schemaServicio(pagina: PaginaServicio) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pagina.detalle?.tituloPagina ?? pagina.titulo,
    description: pagina.texto,
    url: urlAbsoluta(`/servicios/${pagina.slug}`),
    provider: { "@id": ID_ORGANIZACION },
    areaServed: [
      { "@type": "City", name: "Bahía Blanca" },
      { "@type": "State", name: "Provincia de Buenos Aires" },
    ],
    serviceType: pagina.titulo,
  };
}

/** Los servicios de /servicios, cada uno como un Service ofrecido por Syrius. */
export function schemaServicios(servicios: Servicio[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Servicios de SYRIUS Ingeniería SRL",
    numberOfItems: servicios.length,
    itemListElement: servicios.map((servicio, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: servicio.titulo,
        description: servicio.texto,
        url: urlAbsoluta(`/servicios/${servicio.slug}`),
        provider: { "@id": ID_ORGANIZACION },
        areaServed: { "@type": "State", name: "Provincia de Buenos Aires" },
        serviceType: servicio.titulo,
      },
    })),
  };
}
