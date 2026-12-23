-- Corrige textos ya cargados en producción. Se puede correr más de una vez.

-- "Traductores" era un error de traducción: son transductores.
update public.categorias
set lead    = replace(replace(lead, 'Traductores', 'Transductores'), 'traductores', 'transductores'),
    resumen = replace(replace(resumen, 'Traductores', 'Transductores'), 'traductores', 'transductores')
where lead ilike '%traductores%' or resumen ilike '%traductores%';

-- La página se llamaba solo "Software": no decía de qué.
update public.categorias
set titulo_pagina = 'Software AMS Device Manager y ValveLink'
where ruta = 'elementos-finales-de-control/instrumentacion/software' and titulo_pagina = 'Software';
