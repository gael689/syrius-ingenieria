import type { PreguntaFrecuente } from "@/content/faq";

/**
 * Contenido ampliado de las fichas de Productos: modelos, aplicaciones, qué
 * datos mandar para cotizar y preguntas. El nombre, la descripción y la foto
 * siguen saliendo de la base (se editan desde el panel).
 *
 * La clave es la `ruta` de la categoría. Si desde el panel se cambia la
 * dirección de una categoría, hay que cambiarla también acá; mientras tanto la
 * página sigue funcionando, solo que sin esta parte.
 *
 * ⚠️ Solo datos verificables en la documentación de EMERSON. Nada sobre cómo
 * resuelve SYRIUS un trabajo: el cliente no quiere darle esa información a la
 * competencia.
 */
export type FichaProducto = {
  /** Título para Google (sin el nombre de la empresa, que se agrega solo). */
  tituloSeo: string;
  modelos: { nombre: string; texto: string }[];
  aplicaciones: string[];
  datosParaCotizar: string[];
  preguntas: PreguntaFrecuente[];
  /** Slug del servicio relacionado, para enlazarlo. */
  servicio?: string;
};

const EFC = "elementos-finales-de-control";
const MED = "instrumentos-de-medicion";

const DATOS_ACTUADOR = [
  "Tipo, diámetro y marca de la válvula a automatizar",
  "Torque requerido, si lo tenés",
  "Posición segura ante falla: abre, cierra o queda en su lugar",
  "Clasificación del área",
];

const DATOS_INSTRUMENTO = [
  "Fluido y rango de medición",
  "Presión y temperatura de proceso",
  "Conexión al proceso",
  "Señal de salida o protocolo de comunicación",
  "Clasificación del área",
];

export const fichasProductos: Record<string, FichaProducto> = {
  [`${EFC}/valvulas/control`]: {
    tituloSeo: "Válvulas de control Fisher en Bahía Blanca",
    modelos: [
      { nombre: "Fisher easy-e", texto: "Válvulas globo para servicio general, con internos intercambiables según la aplicación." },
      { nombre: "Fisher Vee-Ball", texto: "Válvulas rotativas de bola segmentada, para fluidos con fibras o sólidos en suspensión." },
      { nombre: "Fisher GX", texto: "Válvula y actuador en un conjunto compacto, de selección simple." },
    ],
    aplicaciones: ["Control de caudal", "Control de presión", "Control de temperatura", "Control de nivel"],
    datosParaCotizar: [
      "Fluido y temperatura",
      "Caudal mínimo, normal y máximo",
      "Presión de entrada y de salida",
      "Diámetro y clase de la cañería",
      "Señal de control disponible",
    ],
    preguntas: [
      {
        pregunta: "¿Qué diferencia hay entre una válvula globo y una rotativa?",
        respuesta:
          "La válvula globo regula con un movimiento lineal y se usa mucho cuando hace falta precisión o hay caídas de presión altas. La rotativa regula girando, ofrece más capacidad para el mismo diámetro y tolera mejor los fluidos con sólidos. La elección depende de los datos del proceso.",
      },
      {
        pregunta: "¿También reparan válvulas de control Fisher?",
        respuesta:
          "Sí. En nuestro taller de Bahía Blanca hacemos diagnóstico, reparación, calibración y pruebas de válvulas de control y sus actuadores.",
      },
    ],
    servicio: "mantenimiento-valvulas",
  },
  [`${EFC}/valvulas/aislacion`]: {
    tituloSeo: "Válvulas de aislación Keystone y Vanessa",
    modelos: [
      { nombre: "Keystone", texto: "Válvulas mariposa para aislar líneas de servicio industrial general." },
      { nombre: "Vanessa", texto: "Válvulas de triple excentricidad con asiento metálico, para servicios exigentes." },
    ],
    aplicaciones: ["Aislación de líneas y equipos", "Paradas de mantenimiento", "Corte de flujo", "Líneas de gran diámetro"],
    datosParaCotizar: [
      "Fluido, presión y temperatura",
      "Diámetro y clase de brida",
      "Tipo de montaje",
      "Accionamiento: manual o con actuador",
    ],
    preguntas: [
      {
        pregunta: "¿Se pueden automatizar?",
        respuesta: "Sí. Se pueden equipar con actuadores eléctricos, neumáticos o hidráulicos para operarlas a distancia.",
      },
    ],
    servicio: "mantenimiento-valvulas",
  },
  [`${EFC}/valvulas/seguridad-alivio`]: {
    tituloSeo: "Válvulas de seguridad y alivio Crosby",
    modelos: [
      { nombre: "Crosby J-Series", texto: "Válvulas de alivio de presión de resorte directo." },
      { nombre: "Anderson Greenwood", texto: "Válvulas de alivio operadas por piloto." },
    ],
    aplicaciones: ["Recipientes a presión", "Calderas y líneas de vapor", "Compresores y bombas", "Tanques y separadores"],
    datosParaCotizar: [
      "Fluido y temperatura de alivio",
      "Presión de ajuste (set)",
      "Capacidad de alivio requerida",
      "Contrapresión, si existe",
      "Conexiones de entrada y salida",
    ],
    preguntas: [
      {
        pregunta: "¿Qué diferencia hay entre una de resorte y una operada por piloto?",
        respuesta:
          "En la de resorte, el propio resorte mantiene cerrada la válvula hasta la presión de ajuste. En la operada por piloto, una válvula auxiliar controla la apertura, lo que permite trabajar más cerca de la presión de ajuste.",
      },
      {
        pregunta: "¿Hacen mantenimiento y calibración de válvulas de seguridad?",
        respuesta: "Sí. En nuestro taller realizamos mantenimiento, calibración, pruebas y certificación de válvulas de seguridad.",
      },
    ],
    servicio: "valvulas-de-seguridad",
  },
  [`${EFC}/actuadores/electricos`]: {
    tituloSeo: "Actuadores eléctricos para válvulas Bettis y EIM",
    modelos: [
      { nombre: "Bettis RTS", texto: "Actuadores eléctricos compactos, con opción de retorno por resorte a posición segura." },
      { nombre: "Bettis XTE3000", texto: "Actuador eléctrico multivuelta inteligente para petróleo y gas, energía e industria de procesos." },
      { nombre: "EIM", texto: "Línea de actuadores eléctricos para válvulas industriales." },
      { nombre: "Fisher easy-Drive", texto: "Actuador eléctrico para válvulas de control Fisher en sitios sin aire comprimido." },
    ],
    aplicaciones: ["Operación remota de válvulas", "Sitios sin aire comprimido", "Playas de tanques", "Estaciones de bombeo"],
    datosParaCotizar: [...DATOS_ACTUADOR, "Tensión de alimentación disponible"],
    preguntas: [
      {
        pregunta: "¿Cuándo conviene un actuador eléctrico en lugar de uno neumático?",
        respuesta:
          "Cuando no hay aire comprimido disponible o la válvula está lejos de la red de aire. Además, facilita conocer la posición y el estado de la válvula a distancia.",
      },
    ],
    servicio: "automatizacion",
  },
  [`${EFC}/actuadores/neumaticos`]: {
    tituloSeo: "Actuadores neumáticos Bettis para válvulas",
    modelos: [
      { nombre: "Bettis Serie G", texto: "Actuador de yugo escocés de diseño modular, para válvulas de cuarto de vuelta de alto torque." },
      { nombre: "Bettis Serie GS", texto: "Diseño de yugo escocés para válvulas de cuarto de vuelta." },
    ],
    aplicaciones: ["Válvulas esféricas y mariposa", "Apertura y cierre rápidos", "Válvulas de parada de emergencia", "Oleoductos y gasoductos"],
    datosParaCotizar: [...DATOS_ACTUADOR, "Presión de aire disponible"],
    preguntas: [
      {
        pregunta: "¿Qué es simple efecto y doble efecto?",
        respuesta:
          "El de doble efecto usa aire para abrir y para cerrar. El de simple efecto usa aire en un sentido y un resorte en el otro, así la válvula va a una posición segura si falta el aire.",
      },
    ],
    servicio: "automatizacion",
  },
  [`${EFC}/actuadores/hidraulicos`]: {
    tituloSeo: "Actuadores hidráulicos Bettis para válvulas",
    modelos: [
      { nombre: "Bettis Serie G hidráulico", texto: "Alto torque en un diseño compacto para válvulas de cuarto de vuelta." },
      { nombre: "Bettis GVO", texto: "Actuadores para válvulas de movimiento lineal." },
      { nombre: "Bettis EHO", texto: "Actuador electrohidráulico autónomo, sin central hidráulica externa." },
    ],
    aplicaciones: ["Válvulas de gran diámetro", "Paradas de emergencia (ESD)", "Oleoductos y gasoductos", "Espacios reducidos"],
    datosParaCotizar: [...DATOS_ACTUADOR, "Presión hidráulica disponible", "Tiempo de cierre requerido"],
    preguntas: [
      {
        pregunta: "¿Cuándo se elige un actuador hidráulico?",
        respuesta: "Cuando hace falta mucha fuerza en poco espacio, por ejemplo en válvulas de gran diámetro o de alta presión.",
      },
    ],
    servicio: "automatizacion",
  },
  [`${EFC}/reguladores/presion`]: {
    tituloSeo: "Reguladores de presión Fisher EZR y 67CFR",
    modelos: [
      { nombre: "Fisher EZR", texto: "Regulador reductor de presión operado por piloto, para gas natural y aire." },
      { nombre: "Fisher 67C", texto: "Regulador compacto para suministro de aire o gas a instrumentos." },
      { nombre: "Fisher 67CFR", texto: "Versión con filtro incorporado, para entregar aire limpio a los instrumentos." },
    ],
    aplicaciones: ["Estaciones de regulación de gas", "Aire de instrumentos", "Alimentación de quemadores", "Redes de distribución"],
    datosParaCotizar: [
      "Fluido y temperatura",
      "Presión de entrada mínima y máxima",
      "Presión de salida deseada",
      "Caudal máximo",
      "Diámetro y tipo de conexión",
    ],
    preguntas: [
      {
        pregunta: "¿Necesita energía eléctrica?",
        respuesta: "No. Un regulador trabaja con la propia energía del fluido, sin electricidad ni señal externa.",
      },
    ],
  },
  [`${EFC}/reguladores/contrapresion`]: {
    tituloSeo: "Reguladores de contrapresión Fisher MR98 y MR108",
    modelos: [
      { nombre: "Fisher MR98", texto: "Serie de reguladores de contrapresión, válvulas de alivio y de alivio diferencial." },
      { nombre: "Fisher MR108", texto: "Regulador de contrapresión de acción directa y alta capacidad." },
    ],
    aplicaciones: ["Separadores", "Recirculación de bombas", "Tanques y recipientes", "Sistemas de gas"],
    datosParaCotizar: [
      "Fluido y temperatura",
      "Presión a mantener aguas arriba",
      "Presión aguas abajo",
      "Caudal máximo",
      "Diámetro y tipo de conexión",
    ],
    preguntas: [
      {
        pregunta: "¿Qué diferencia hay con un regulador de presión común?",
        respuesta:
          "El regulador de presión controla la presión de salida. El de contrapresión controla la de entrada: abre cuando la presión aguas arriba supera el valor ajustado.",
      },
    ],
  },
  [`${EFC}/instrumentacion/transductores-ip`]: {
    tituloSeo: "Transductores I/P Fisher 846 (4-20 mA)",
    modelos: [
      { nombre: "Fisher 846", texto: "Transductor electroneumático: recibe una señal de 4-20 mA y entrega una señal neumática proporcional." },
    ],
    aplicaciones: ["Actuadores neumáticos", "Posicionadores neumáticos", "Integración con sistemas de control electrónicos"],
    datosParaCotizar: ["Señal de entrada", "Señal neumática de salida", "Presión de suministro de aire", "Clasificación del área"],
    preguntas: [
      {
        pregunta: "¿Qué diferencia hay entre un transductor I/P y un posicionador?",
        respuesta:
          "El transductor I/P solo convierte la señal eléctrica en neumática. El posicionador, además, mide la posición de la válvula y la corrige.",
      },
    ],
    servicio: "instrumentos",
  },
  [`${EFC}/instrumentacion/controladores-neumaticos`]: {
    tituloSeo: "Controladores neumáticos de nivel Fisher 2500",
    modelos: [
      { nombre: "Fisher 2500", texto: "Controlador o transmisor neumático que, junto con un sensor de desplazador Fisher 249, trabaja con nivel de líquido, interfaz entre dos líquidos o densidad." },
    ],
    aplicaciones: ["Control de nivel en separadores", "Control de interfaz", "Sitios sin energía eléctrica"],
    datosParaCotizar: ["Variable a controlar y rango", "Fluido y densidad", "Presión y temperatura", "Conexión y montaje del sensor"],
    preguntas: [
      {
        pregunta: "¿Funciona sin electricidad?",
        respuesta: "Sí. Mide, compara con el punto de ajuste y corrige usando solo aire o gas de instrumentos.",
      },
    ],
    servicio: "instrumentos",
  },
  [`${EFC}/instrumentacion/posicionadores`]: {
    tituloSeo: "Posicionadores FIELDVUE DVC6200 y DVC7K",
    modelos: [
      { nombre: "FIELDVUE DVC7K", texto: "Con interfaz local, Bluetooth y realimentación de posición sin contacto con el vástago." },
      { nombre: "FIELDVUE DVC6200", texto: "Posicionador digital con diagnóstico de la válvula y respaldo por presión ante problemas de realimentación." },
      { nombre: "FIELDVUE DVC2000", texto: "Posicionador digital compacto de la misma línea." },
    ],
    aplicaciones: ["Válvulas de control", "Válvulas todo o nada", "Mantenimiento predictivo", "Modernización de válvulas existentes"],
    datosParaCotizar: [
      "Marca y modelo de la válvula y del actuador",
      "Movimiento lineal o rotativo",
      "Protocolo: HART o Foundation Fieldbus",
      "Clasificación del área",
    ],
    preguntas: [
      {
        pregunta: "¿Se puede poner un posicionador digital en una válvula que ya está instalada?",
        respuesta: "En muchos casos sí. Pasanos la marca y el modelo de la válvula y del actuador, y te confirmamos la compatibilidad.",
      },
    ],
    servicio: "automatizacion",
  },
  [`${EFC}/instrumentacion/software`]: {
    tituloSeo: "Software AMS Device Manager y ValveLink",
    modelos: [
      { nombre: "AMS Device Manager", texto: "Configuración, documentación y seguimiento de los instrumentos de campo desde una sola plataforma." },
      { nombre: "ValveLink", texto: "Configuración, calibración y diagnóstico de válvulas con posicionadores FIELDVUE." },
    ],
    aplicaciones: ["Diagnóstico de válvulas de control", "Mantenimiento predictivo", "Configuración de instrumentos", "Planificación de paradas"],
    datosParaCotizar: ["Cantidad de instrumentos y válvulas", "Marcas y modelos instalados", "Protocolo de comunicación", "Sistema de control existente"],
    preguntas: [
      {
        pregunta: "¿Para qué sirve el software en una válvula de control?",
        respuesta:
          "Lee la información del posicionador digital y muestra el estado de la válvula sin desmontarla. Así se puede decidir qué válvulas necesitan mantenimiento y cuáles no.",
      },
    ],
    servicio: "automatizacion",
  },
  [`${MED}/caudal`]: {
    tituloSeo: "Caudalímetros Micro Motion y Rosemount",
    modelos: [
      { nombre: "Micro Motion Coriolis", texto: "Medición directa de caudal másico y densidad, sin partes móviles." },
      { nombre: "Rosemount magnéticos", texto: "Para líquidos conductivos, como agua y efluentes." },
    ],
    aplicaciones: ["Balance de planta", "Carga y despacho", "Agua y efluentes", "Dosificación"],
    datosParaCotizar: ["Fluido y conductividad, si la conocés", "Caudal mínimo, normal y máximo", "Diámetro de la cañería", "Presión y temperatura", "Precisión requerida"],
    preguntas: [
      {
        pregunta: "¿Coriolis o magnético?",
        respuesta:
          "El Coriolis mide masa y densidad y sirve para casi cualquier líquido. El magnético es una buena opción para líquidos conductivos, como el agua, pero no mide hidrocarburos ni gases.",
      },
    ],
    servicio: "instrumentos",
  },
  [`${MED}/temperatura`]: {
    tituloSeo: "Transmisores de temperatura Rosemount 644 y 3144P",
    modelos: [
      { nombre: "Rosemount 644", texto: "Transmisor versátil, para montaje en cabezal o en riel." },
      { nombre: "Rosemount 3144P", texto: "Alta exactitud y estabilidad para aplicaciones críticas de control y seguridad." },
    ],
    aplicaciones: ["Hornos y calderas", "Intercambiadores de calor", "Reactores", "Tanques"],
    datosParaCotizar: [...DATOS_INSTRUMENTO, "Tipo de sensor: RTD o termocupla"],
    preguntas: [
      {
        pregunta: "¿Conviene una RTD o una termocupla?",
        respuesta: "La RTD suele dar más exactitud a temperaturas moderadas. La termocupla soporta temperaturas más altas.",
      },
    ],
    servicio: "instrumentos",
  },
  [`${MED}/presion`]: {
    tituloSeo: "Transmisores de presión Rosemount 3051",
    modelos: [
      { nombre: "Rosemount 3051", texto: "Familia de transmisores para medir presión, nivel y caudal por presión diferencial." },
    ],
    aplicaciones: ["Presión manométrica y absoluta", "Presión diferencial", "Nivel en tanques", "Caudal con elemento primario"],
    datosParaCotizar: DATOS_INSTRUMENTO,
    preguntas: [
      {
        pregunta: "¿Calibran transmisores de presión?",
        respuesta: "Sí. Hacemos calibración, verificación y configuración de instrumentos de proceso.",
      },
    ],
    servicio: "instrumentos",
  },
  [`${MED}/nivel`]: {
    tituloSeo: "Transmisores de nivel Rosemount para tanques",
    modelos: [
      { nombre: "Rosemount 3051SAL", texto: "Medición de nivel por presión, con opción de sellos remotos." },
      { nombre: "Rosemount 5408", texto: "Radar sin contacto, para líquidos y sólidos." },
    ],
    aplicaciones: ["Tanques de almacenamiento", "Recipientes presurizados", "Silos", "Separadores"],
    datosParaCotizar: [...DATOS_INSTRUMENTO, "Altura y forma del tanque"],
    preguntas: [
      {
        pregunta: "¿Cuándo conviene un radar sin contacto?",
        respuesta: "Cuando el producto es corrosivo o sucio, o cuando se busca reducir el mantenimiento, porque el equipo no toca el fluido.",
      },
    ],
    servicio: "instrumentos",
  },
  [`${MED}/analitica-gases`]: {
    tituloSeo: "Analizadores de oxígeno y combustión Rosemount",
    modelos: [
      { nombre: "Rosemount 6888", texto: "Analizador de oxígeno in situ para calderas, hornos y calentadores." },
      { nombre: "Rosemount OCX8800", texto: "Medición continua de oxígeno y combustibles en gases de combustión." },
    ],
    aplicaciones: ["Calderas", "Hornos de proceso", "Calentadores", "Ajuste de la relación aire-combustible"],
    datosParaCotizar: ["Equipo de combustión y combustible", "Temperatura de los gases", "Gases a medir", "Punto de instalación", "Clasificación del área"],
    preguntas: [
      {
        pregunta: "¿Para qué medir oxígeno en los gases de combustión?",
        respuesta: "Para ajustar el aire que entra al quemador. Con exceso de aire se desperdicia combustible; con poco aire la combustión es incompleta.",
      },
    ],
    servicio: "instrumentos",
  },
  [`${MED}/analitica-liquidos`]: {
    tituloSeo: "Analizadores de pH y conductividad Rosemount",
    modelos: [
      { nombre: "Rosemount 56", texto: "Analizador para medición continua de variables como pH, conductividad y oxígeno disuelto." },
      { nombre: "Rosemount 1058", texto: "Transmisor para mediciones analíticas en líquidos." },
    ],
    aplicaciones: ["Tratamiento de agua y efluentes", "Agua de calderas", "Industria química", "Industria alimenticia"],
    datosParaCotizar: ["Variable a medir y rango", "Tipo de líquido", "Presión y temperatura", "Montaje: en línea o en tanque"],
    preguntas: [
      {
        pregunta: "¿Cada cuánto hay que calibrar un sensor de pH?",
        respuesta: "Depende del proceso: cuanto más agresivo o sucio es el líquido, más seguido. Consultanos por tu aplicación y te orientamos.",
      },
    ],
    servicio: "instrumentos",
  },
};

/** Títulos para Google de las categorías que agrupan productos (no tienen ficha). */
export const titulosSeoRamas: Record<string, string> = {
  [EFC]: "Válvulas, actuadores y reguladores industriales",
  [`${EFC}/valvulas`]: "Válvulas industriales en Bahía Blanca",
  [`${EFC}/actuadores`]: "Actuadores para válvulas Bettis, EIM y Fisher",
  [`${EFC}/reguladores`]: "Reguladores de presión Fisher",
  [`${EFC}/instrumentacion`]: "Instrumentación para válvulas de control",
  [MED]: "Instrumentos de medición Rosemount y Micro Motion",
};
