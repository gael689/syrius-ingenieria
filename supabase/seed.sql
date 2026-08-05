-- ============================================================================
-- Seed — carga el contenido que HOY se ve en producción (leído de
-- content/productos.ts, content/servicios-pagina.ts, content/emerson-pagina.ts,
-- content/empresa-pagina.ts y content/home.ts) dentro de las tablas del panel.
--
-- Correr una sola vez, después de 0001_init.sql, en un proyecto recién creado.
-- No es idempotente a propósito (evita duplicar si se corre dos veces por
-- error) — si hace falta re-sembrar, primero `truncate` las 5 tablas.
--
-- Nota: el título/bajada de la portada /productos (sin categoría, un nivel
-- por encima de "Elementos finales de control" e "Instrumentos de Medición")
-- no es parte del árbol de categorías — queda pendiente de decidir dónde
-- vive cuando se construya la ruta catch-all (fase 3 del plan).
-- ============================================================================

-- ----------------------------------------------------------------------------
-- categorias
-- ----------------------------------------------------------------------------
do $$
declare
  v_efc            uuid; -- elementos-finales-de-control
  v_idm            uuid; -- instrumentos-de-medicion
  v_valvulas       uuid;
  v_actuadores     uuid;
  v_reguladores    uuid;
  v_instrumentacion uuid;
begin

  -- ===== Nivel 1 =====
  insert into categorias
    (parent_id, slug, tipo, orden, publicado, nombre, resumen, titulo_pagina, lead, imagen, imagen_alt, columnas, cta_titulo, cta_texto)
  values
    (null, 'elementos-finales-de-control', 'rama', 1, true,
     'Elementos finales de control',
     'Válvulas, actuadores, reguladores e instrumentación para operar y proteger el proceso.',
     'Elementos finales de control',
     'Válvulas, actuadores, reguladores e instrumentación EMERSON para operar y proteger el proceso industrial.',
     '/images/productos/valvulas-control.jpg',
     'Elementos finales de control EMERSON Automation Solutions',
     2,
     '¿No encontrás lo que necesitás?',
     'Contanos tu aplicación y te ayudamos a encontrar el producto EMERSON adecuado.')
  returning id into v_efc;

  insert into categorias
    (parent_id, slug, tipo, orden, publicado, nombre, resumen, titulo_pagina, lead, imagen, imagen_alt, columnas, cta_titulo, cta_texto)
  values
    (null, 'instrumentos-de-medicion', 'rama', 2, true,
     'Instrumentos de Medición',
     'Caudal, temperatura, presión, nivel y analítica de gases y líquidos con alta precisión.',
     'Instrumentos de Medición',
     'Medición precisa de las variables de proceso para un mejor control operativo, más seguridad y mayor eficiencia. Contamos con instrumentación Rosemount y Micro Motion de EMERSON.',
     '/images/home/instrumentos.jpg',
     'Instrumentos de medición EMERSON Automation Solutions',
     3,
     '¿Necesitás asesoramiento para elegir el instrumento adecuado?',
     'Contanos tu aplicación y te asesoramos sin compromiso.')
  returning id into v_idm;

  -- ===== Nivel 2, bajo Elementos finales de control =====
  insert into categorias
    (parent_id, slug, tipo, orden, publicado, nombre, resumen, titulo_pagina, lead, imagen, imagen_alt, cta_titulo, cta_texto)
  values
    (v_efc, 'valvulas', 'rama', 1, true,
     'Válvulas',
     'Control, aislación y seguridad para los procesos más exigentes.',
     'Válvulas industriales EMERSON',
     'Las válvulas industriales controlan, regulan y protegen los procesos productivos. En SYRIUS Ingeniería SRL ofrecemos soluciones EMERSON diseñadas para brindar la máxima confiabilidad, incluso en las aplicaciones más exigentes.',
     '/images/productos/valvulas-control.jpg',
     'Válvulas industriales EMERSON Automation Solutions',
     '¿Necesitás asesoramiento para elegir la válvula adecuada?',
     'Contanos tu aplicación y te asesoramos sin compromiso.')
  returning id into v_valvulas;

  insert into categorias
    (parent_id, slug, tipo, orden, publicado, nombre, resumen, titulo_pagina, lead, imagen, imagen_alt, cta_titulo, cta_texto)
  values
    (v_efc, 'actuadores', 'rama', 2, true,
     'Actuadores',
     'Automatización eléctrica, neumática e hidráulica de válvulas de cuarto de vuelta y lineales.',
     'Actuadores EMERSON',
     'Automatizan válvulas de cuarto de vuelta y lineales, permitiendo operación remota y funciones de seguridad. Trabajamos con las líneas eléctricas, neumáticas e hidráulicas de EMERSON.',
     '/images/productos/actuadores-neumaticos.jpg',
     'Actuadores EMERSON Automation Solutions',
     '¿Necesitás asesoramiento para elegir el actuador adecuado?',
     'Contanos tu aplicación y te asesoramos sin compromiso.')
  returning id into v_actuadores;

  insert into categorias
    (parent_id, slug, tipo, orden, publicado, nombre, resumen, titulo_pagina, lead, imagen, imagen_alt, cta_titulo, cta_texto)
  values
    (v_efc, 'reguladores', 'rama', 3, true,
     'Reguladores',
     'Control autónomo de presión y contra-presión sin necesidad de energía eléctrica.',
     'Reguladores EMERSON',
     'Mantienen de forma autónoma la presión de un sistema, sin necesidad de energía eléctrica. Trabajamos con la línea Fisher™ de reguladores de presión y contra-presión.',
     '/images/productos/reguladores-presion.jpg',
     'Reguladores EMERSON Automation Solutions',
     '¿Necesitás asesoramiento para elegir el regulador adecuado?',
     'Contanos tu aplicación y te asesoramos sin compromiso.')
  returning id into v_reguladores;

  insert into categorias
    (parent_id, slug, tipo, orden, publicado, nombre, resumen, titulo_pagina, lead, imagen, imagen_alt, cta_titulo, cta_texto)
  values
    (v_efc, 'instrumentacion', 'rama', 4, true,
     'Instrumentación',
     'Transductores, controladores, posicionadores digitales y software de diagnóstico.',
     'Instrumentación EMERSON',
     'Transductores, controladores neumáticos, posicionadores digitales y software para configurar, operar y diagnosticar válvulas de control.',
     '/images/productos/posicionadores.jpg',
     'Instrumentación EMERSON Automation Solutions',
     '¿Necesitás asesoramiento para elegir el instrumento adecuado?',
     'Contanos tu aplicación y te asesoramos sin compromiso.')
  returning id into v_instrumentacion;

  -- ===== Nivel 3, hojas bajo Válvulas =====
  insert into categorias
    (parent_id, slug, tipo, orden, publicado, nombre, resumen, titulo_pagina, lead, imagen, imagen_alt, marca, descripcion, catalogo_url)
  values
    (v_valvulas, 'control', 'hoja', 1, true,
     'Válvulas de Control',
     'Regulan automáticamente caudal, presión, temperatura o nivel, manteniendo estable el proceso.',
     'Válvulas de Control',
     'Regulan automáticamente variables como caudal, presión, temperatura o nivel, manteniendo estable el proceso y mejorando la eficiencia operativa.',
     '/images/productos/valvulas-control.jpg', 'Válvulas de Control',
     'Fisher',
     'Trabajamos con la línea **Fisher™** de EMERSON: válvulas globo, rotativas y sistemas compactos de válvula y actuador, con trims intercambiables y diagnóstico inteligente para maximizar el rendimiento de la planta.',
     'https://www.emerson.com/en/final-control/brands/fisher'),

    (v_valvulas, 'aislacion', 'hoja', 2, true,
     'Válvulas de Aislación',
     'Aíslan sectores del proceso para mantenimiento o para garantizar un cierre seguro del flujo.',
     'Válvulas de Aislación',
     'Permiten aislar sectores del proceso para tareas de mantenimiento o garantizar un cierre seguro del flujo.',
     '/images/productos/valvulas-aislacion.jpg', 'Válvulas de Aislación',
     'Keystone / Vanessa',
     'Trabajamos con las líneas **Keystone™** (válvulas mariposa) y Vanessa™ (válvulas triple excéntrica) de EMERSON, reconocidas por su hermeticidad, robustez y larga vida útil en servicio industrial exigente, con opción de automatización mediante actuadores.',
     'https://www.emerson.com/en/final-control/brands/keystone'),

    (v_valvulas, 'seguridad-alivio', 'hoja', 3, true,
     'Válvulas de Seguridad/Alivio',
     'Protegen equipos y procesos frente a condiciones de sobrepresión.',
     'Válvulas de Seguridad/Alivio',
     'Protegen equipos y procesos frente a condiciones de sobrepresión, un componente esencial para la integridad de las instalaciones.',
     '/images/productos/valvulas-seguridad.jpg', 'Válvulas de Seguridad/Alivio',
     'Crosby / Anderson Greenwood',
     'Ofrecemos las marcas **Crosby™** (línea J-Series, de resorte directo) y Anderson Greenwood™ (operadas por piloto) de EMERSON, con más de un siglo de liderazgo en aplicaciones críticas de alivio y seguridad.',
     'https://www.emerson.com/en-us/catalog/crosby-j-series');

  -- ===== Nivel 3, hojas bajo Actuadores =====
  insert into categorias
    (parent_id, slug, tipo, orden, publicado, nombre, resumen, titulo_pagina, lead, imagen, imagen_alt, marca, descripcion, catalogo_url)
  values
    (v_actuadores, 'electricos', 'hoja', 1, true,
     'Eléctricos',
     'Operación remota con motor eléctrico, monitoreo de posición y retorno por resorte fail-safe.',
     'Actuadores Eléctricos',
     'Automatizan válvulas de cuarto de vuelta mediante motores eléctricos, con operación remota y funciones de seguridad.',
     '/images/productos/actuadores-electricos.jpg', 'Actuadores Eléctricos',
     'Bettis / EIM / Fisher',
     'Trabajamos con actuadores eléctricos **Bettis™** (RTS y XTE3000, con retorno por resorte fail-safe), EIM™ y Fisher™ easy-Drive™, que permiten monitoreo de posición y comunicación digital sin necesidad de aire comprimido.',
     'https://www.emerson.com/en-us/catalog/bettis-sku-xte3000'),

    (v_actuadores, 'neumaticos', 'hoja', 2, true,
     'Neumáticos',
     'Automatización con aire comprimido, diseño scotch yoke modular, apto para aplicaciones SIL.',
     'Actuadores Neumáticos',
     'Automatizan válvulas de cuarto de vuelta con aire comprimido, mediante un diseño modular tipo yugo escocés.',
     '/images/productos/actuadores-neumaticos.jpg', 'Actuadores Neumáticos',
     'Bettis',
     'Los actuadores neumáticos **Bettis™** (Serie G y GS) utilizan un diseño scotch yoke modular que simplifica el mantenimiento y garantiza el torque requerido, incluso en aplicaciones de seguridad instrumentada (SIL).',
     'https://www.emerson.com/en/final-control/products/bettis-g-series-pneumatic'),

    (v_actuadores, 'hidraulicos', 'hoja', 3, true,
     'Hidráulicos',
     'Alto torque en espacios compactos, ideales para válvulas de gran diámetro y paradas de emergencia.',
     'Actuadores Hidráulicos',
     'Entregan alto torque en espacios compactos, ideales para válvulas de gran diámetro o paradas de emergencia.',
     '/images/productos/actuadores-hidraulicos.jpg', 'Actuadores Hidráulicos',
     'Bettis',
     'Los actuadores hidráulicos **Bettis™** (Serie G Hydraulic, GVO y EHO electro-hidráulico) ofrecen fuerza de cierre confiable y respuesta rápida, especialmente en sistemas de parada de seguridad (ESD).',
     'https://www.emerson.com/en/final-control/products/bettis-g-series-hydraulic');

  -- ===== Nivel 3, hojas bajo Reguladores =====
  insert into categorias
    (parent_id, slug, tipo, orden, publicado, nombre, resumen, titulo_pagina, lead, imagen, imagen_alt, marca, descripcion, catalogo_url)
  values
    (v_reguladores, 'presion', 'hoja', 1, true,
     'De Presión',
     'Mantienen estable la presión de salida ante variaciones de caudal o presión de entrada.',
     'Reguladores de Presión',
     'Mantienen automáticamente una presión de salida estable, independientemente de las variaciones de caudal o presión de entrada.',
     '/images/productos/reguladores-presion.jpg', 'Reguladores de Presión',
     'Fisher',
     'Trabajamos con reguladores **Fisher™ EZR** (pilotados, para servicios exigentes) y 67C/67CFR (suministro de instrumentos), esenciales para alimentar instrumentos neumáticos o controlar presión en procesos de gas y líquido.',
     'https://www.emerson.com/en-us/catalog/fisher-ezr'),

    (v_reguladores, 'contrapresion', 'hoja', 2, true,
     'De Contra-Presión',
     'Mantienen una presión mínima aguas arriba, protegiendo equipos aguas abajo del proceso.',
     'Reguladores de Contra-Presión',
     'Mantienen una presión mínima aguas arriba del equipo, protegiendo el sistema frente a variaciones aguas abajo.',
     '/images/productos/reguladores-contrapresion.jpg', 'Reguladores de Contra-Presión',
     'Fisher',
     'Los reguladores de contra-presión **Fisher™ MR98 y MR108** protegen separadores, tanques y sistemas de distribución de gas frente a variaciones de presión, con alta capacidad de alivio.',
     'https://www.emerson.com/en-us/catalog/fisher-mr98');

  -- ===== Nivel 3, hojas bajo Instrumentación =====
  insert into categorias
    (parent_id, slug, tipo, orden, publicado, nombre, resumen, titulo_pagina, lead, imagen, imagen_alt, marca, descripcion, catalogo_url)
  values
    (v_instrumentacion, 'transductores-ip', 'hoja', 1, true,
     'Transductores I/P',
     'Convierten una señal eléctrica de control en una señal neumática proporcional.',
     'Transductores I/P',
     'Convierten una señal eléctrica de control en una señal neumática proporcional.',
     '/images/productos/transductores-ip.jpg', 'Transductores I/P',
     'Fisher',
     'El transductor **Fisher™ 846** convierte una señal de 4-20 mA en una señal neumática proporcional, permitiendo operar actuadores y posicionadores neumáticos desde sistemas de control electrónicos.',
     'https://www.emerson.com/en/final-control/products/fisher-846'),

    (v_instrumentacion, 'controladores-neumaticos', 'hoja', 2, true,
     'Controladores Neumáticos',
     'Instrumentos autónomos que corrigen el proceso sin necesidad de energía eléctrica.',
     'Controladores Neumáticos',
     'Instrumentos autónomos que comparan la variable de proceso con un punto de ajuste, sin necesidad de energía eléctrica.',
     '/images/productos/controladores-neumaticos.jpg', 'Controladores Neumáticos',
     'Fisher',
     'Los controladores neumáticos **Fisher™ 4160 y 2500 Series** generan una señal de corrección neumática de forma autónoma, ideales para plantas sin infraestructura electrónica o en zonas clasificadas.',
     'https://www.emerson.com/en-us/catalog/fisher-2500'),

    (v_instrumentacion, 'posicionadores', 'hoja', 3, true,
     'Posicionadores',
     'Controlan con precisión la posición de la válvula y diagnostican su estado en línea.',
     'Posicionadores',
     'Controlan con precisión la posición de la válvula y diagnostican su estado en línea, sin necesidad de desmontarla.',
     '/images/productos/posicionadores.jpg', 'Posicionadores',
     'FIELDVUE (Fisher)',
     'Los posicionadores digitales **FIELDVUE™** —el nuevo DVC7K, además del DVC6200 y el DVC2000— comunican por HART o Foundation Fieldbus y ofrecen diagnóstico avanzado del estado de la válvula, permitiendo mantenimiento predictivo.',
     'https://www.emerson.com/en-us/catalog/fisher-dvc7k'),

    (v_instrumentacion, 'software', 'hoja', 4, true,
     'Software',
     'Configuración, calibración y diagnóstico predictivo de válvulas de control.',
     'Software',
     'Configuración, calibración y diagnóstico predictivo de válvulas de control desde una sola plataforma.',
     '/images/productos/software-valvelink.jpg', 'Software',
     'AMS Device Manager / ValveLink',
     'El software **AMS Device Manager**, con la aplicación ValveLink™, permite configurar y diagnosticar en línea las válvulas equipadas con posicionadores FIELDVUE™, anticipando fallas y reduciendo paradas no planificadas.',
     'https://www.emerson.com/es/automation-systems/asset-performance-management/field-device-management/ams-device-manager/ams-valvelink-snap-on');

  -- ===== Nivel 2, hojas directas bajo Instrumentos de Medición =====
  insert into categorias
    (parent_id, slug, tipo, orden, publicado, nombre, resumen, titulo_pagina, lead, imagen, imagen_alt, marca, descripcion, catalogo_url)
  values
    (v_idm, 'caudal', 'hoja', 1, true,
     'Caudal',
     'Tecnologías Coriolis, magnéticas y vortex según la aplicación.',
     'Instrumentos de Caudal',
     'Conocer con precisión cuánto fluido circula por el proceso es clave para el control operativo y la optimización del consumo.',
     '/images/productos/caudal.jpg', 'Instrumentos de Caudal',
     'Micro Motion / Rosemount',
     'Trabajamos con caudalímetros Coriolis **Micro Motion™** y magnéticos Rosemount™, con muy alta exactitud y diagnósticos inteligentes que reducen paradas no planificadas.',
     'https://www.emerson.com/en-us/automation/measurement-instrumentation/flow-measurement'),

    (v_idm, 'temperatura', 'hoja', 2, true,
     'Temperatura',
     'Medición precisa que protege equipos y mantiene condiciones seguras.',
     'Instrumentos de Temperatura',
     'La medición precisa de temperatura garantiza la calidad del proceso, protege los equipos y mantiene condiciones operativas seguras.',
     '/images/productos/temperatura.jpg', 'Instrumentos de Temperatura',
     'Rosemount',
     'Contamos con transmisores de temperatura **Rosemount™**, con diagnósticos como Hot Backup™ y alta estabilidad para aplicaciones críticas de control y seguridad.',
     'https://www.emerson.com/en/measurement-instrumentation/products/rosemount-644-temperature-transmitter-family'),

    (v_idm, 'presion', 'hoja', 3, true,
     'Presión',
     'Supervisión continua con alta exactitud y estabilidad a largo plazo.',
     'Instrumentos de Presión',
     'Los transmisores de presión supervisan de forma continua el comportamiento del proceso, mejorando la seguridad y el control operacional.',
     '/images/productos/presion.jpg', 'Instrumentos de Presión',
     'Rosemount',
     'Trabajamos con la familia **Rosemount™ 3051**, la línea de transmisores de presión más instalada del mundo, con soluciones todo-en-uno para presión, nivel y caudal.',
     'https://www.emerson.com/en/measurement-instrumentation/products/rosemount-3051-pressure-transmitter-family'),

    (v_idm, 'nivel', 'hoja', 4, true,
     'Nivel',
     'Monitoreo de líquidos y sólidos en tanques, recipientes y silos.',
     'Instrumentos de Nivel',
     'Los sistemas de medición de nivel monitorean líquidos y sólidos en tanques, recipientes y silos, facilitando el control del proceso.',
     '/images/productos/nivel.jpg', 'Instrumentos de Nivel',
     'Rosemount',
     'Contamos con transmisores **Rosemount™** de nivel por sello remoto y radar sin contacto, ideales para tanques presurizados, ventilados y silos.',
     'https://www.emerson.com/en/measurement-instrumentation/products'),

    (v_idm, 'analitica-gases', 'hoja', 5, true,
     'Analítica de Gases',
     'Medición continua de oxígeno y combustibles en gases de combustión.',
     'Analítica de Gases',
     'Medición continua de oxígeno y combustibles en gases de combustión, para optimizar la eficiencia y reducir emisiones.',
     '/images/productos/analitica-gases.jpg', 'Analítica de Gases',
     'Rosemount',
     'Los analizadores **Rosemount™** (6888A/6888C in situ y OCX8800) miden de forma continua la composición de gases de combustión en calderas, hornos y calentadores, ayudando a reducir el consumo energético y las emisiones de NOx, CO y CO2.',
     'https://www.emerson.com/en/measurement-instrumentation/products/rosemount-6888a-in-situ-oxygen-analyzer'),

    (v_idm, 'analitica-liquidos', 'hoja', 6, true,
     'Analítica de Líquidos',
     'Medición continua de pH, conductividad, oxígeno disuelto y turbidez.',
     'Analítica de Líquidos',
     'Medición continua de pH, conductividad, oxígeno disuelto y turbidez en procesos líquidos.',
     '/images/productos/analitica-liquidos.jpg', 'Analítica de Líquidos',
     'Rosemount',
     'Los analizadores **Rosemount™** (Model 56 y transmisor 1058) miden parámetros críticos de calidad de agua y proceso, utilizados en tratamiento de efluentes, industria química, alimenticia y de ciencias de la vida.',
     'https://www.emerson.com/en-us/automation/measurement-instrumentation/liquid-analysis');

end $$;

-- ----------------------------------------------------------------------------
-- servicios
-- ----------------------------------------------------------------------------
insert into servicios (slug, titulo, texto, bullets, texto_bloqueado, orden, publicado) values
('ingenieria', 'Ingeniería',
 'Diseñamos soluciones de ingeniería que optimizan el desempeño, la seguridad y la confiabilidad de los procesos industriales. Nuestro equipo desarrolla proyectos de automatización, control e instrumentación, brindando soporte técnico especializado desde la ingeniería conceptual hasta la puesta en marcha.',
 array['Selección e integración de instrumentación', 'Soporte técnico hasta la puesta en marcha', 'Automatización y control de procesos', 'Ingeniería conceptual y de detalle'],
 true, 1, true),

('mantenimiento-valvulas', 'Mantenimiento de Válvulas',
 'Maximizamos la disponibilidad y el rendimiento de los activos mediante servicios especializados para válvulas de control, válvulas de seguridad, actuadores y accesorios. Realizamos diagnóstico, mantenimiento, reparación, calibración, pruebas y certificación, ayudando a reducir tiempos de parada y extender la vida útil de los equipos.',
 array['Diagnóstico', 'Reparación', 'Calibración', 'Pruebas y certificación'],
 true, 2, true),

('instrumentos', 'Instrumentos',
 'Proveemos servicios integrales para instrumentos de proceso, incluyendo instalación, configuración, calibración, verificación y mantenimiento. Nuestras soluciones aseguran mediciones precisas, mayor confiabilidad operativa y un mejor desempeño de los sistemas de control en aplicaciones industriales críticas.',
 array['Instalación', 'Configuración', 'Calibración y verificación', 'Mantenimiento'],
 true, 3, true),

('automatizacion', 'Automatización',
 'Integramos actuadores, posicionadores digitales y sistemas de control para supervisar y optimizar los procesos industriales en tiempo real. Trabajamos con las principales marcas del mercado —Bettis™, Fisher™ y EIM™, entre otras— junto con posicionadores digitales FIELDVUE™ de EMERSON, con calibración automática, diagnóstico en línea y previsión de mantenimiento que permiten anticipar fallas sin desmontar el equipo, además de funciones de seguridad (SIS).',
 array['Actuadores de múltiples marcas', 'Posicionadores digitales FIELDVUE', 'Diagnóstico y prevención de fallas', 'Funciones de seguridad (SIS)'],
 false, 4, true);

-- ----------------------------------------------------------------------------
-- productos_destacados
-- ----------------------------------------------------------------------------
insert into productos_destacados (slug, nombre, descripcion, imagen, orden, publicado) values
('dvc7k', 'Fisher™ FIELDVUE™ DVC7K', 'Controlador digital de válvulas con diagnóstico embebido y feedback sin contacto físico.', '/images/emerson/destacados/dvc7k.png', 1, true),
('dpc2k', 'Fisher™ FIELDVUE™ DPC2K', 'Controlador digital de proceso electro-neumático, reemplazo directo de controladores neumáticos.', '/images/emerson/destacados/dpc2k.png', 2, true),
('rosemount-3144p', 'Rosemount™ 3144P', 'Transmisor de temperatura de alta exactitud y estabilidad, con carcasa de doble compartimento.', '/images/emerson/destacados/rosemount-3144p.webp', 3, true),
('rosemount-x-well', 'Rosemount™ X-well™ Technology', 'Medición de temperatura de proceso sin thermowell ni penetración, hasta 70% menos tiempo de instalación.', '/images/emerson/destacados/rosemount-xwell.webp', 4, true),
('rosemount-4051slt', 'Rosemount™ 4051SLT', 'Transmisor de nivel para tanques presurizados y ventilados, con conectividad Bluetooth.', '/images/emerson/destacados/rosemount-4051slt.webp', 5, true),
('crosby-bellows-leak-detection', 'Crosby™ Bellows Leak Detection', 'Detección de fugas por fuelle en tiempo real, hasta 90% menos emisiones fugitivas.', '/images/emerson/destacados/crosby-j-series.png', 6, true),
('flexim-fluxus-f601', 'Flexim™ FLUXUS™ F601', 'Caudalímetro ultrasónico portátil, no intrusivo (clamp-on), para servicio y mantenimiento.', '/images/emerson/destacados/flexim-fluxus-f601.webp', 7, true);

-- ----------------------------------------------------------------------------
-- clientes
-- ----------------------------------------------------------------------------
insert into clientes (nombre, logo, invertir, escala, orden, publicado) values
('DOW Chemical Company', '/images/empresa/empresas/DOW-logo.svg', false, 1, 1, true),
('Trafigura', '/images/empresa/empresas/trafigura.png', false, 1, 2, true),
('Compañía MEGA S.A.', '/images/empresa/empresas/mega_nuevo.jpg', false, 1, 3, true),
('Otamerica', '/images/empresa/empresas/logo-otamerica-300x76.png', false, 1, 4, true),
('Unipar Indupa SAIC', '/images/empresa/empresas/logo-unipar.svg', false, 1, 5, true),
('TGS', '/images/empresa/empresas/tgs.png', false, 1.6, 6, true),
('Profertil S.A.', '/images/empresa/empresas/logo-profertil-05-1.png', false, 1, 7, true),
('Pampa Energía', '/images/empresa/empresas/Pampa-Energia.png', false, 1.4, 8, true),
('Air Liquide Argentina S.A.', '/images/empresa/empresas/air-liquide_1_1.svg', false, 1, 9, true),
('Smurfit Kappa S.A.', '/images/empresa/empresas/SW_LOGO_2COL.svg', false, 1, 10, true);

-- ----------------------------------------------------------------------------
-- linkedin_posts
-- ----------------------------------------------------------------------------
insert into linkedin_posts (url_post, embed_url, titulo, orden, publicado) values
('https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7472637529163354112',
 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7472637529163354112',
 'Publicación de LinkedIn de SYRIUS Ingeniería SRL', 1, true),
('https://www.linkedin.com/embed/feed/update/urn:li:share:7471203637755703296',
 'https://www.linkedin.com/embed/feed/update/urn:li:share:7471203637755703296',
 'Publicación de LinkedIn de SYRIUS Ingeniería SRL', 2, true);
