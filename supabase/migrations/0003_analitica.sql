-- ============================================================================
-- Analítica propia del sitio, para verla desde /admin/analitica.
--
-- Sin cookies ni datos personales: no se guarda IP, ni nombre, ni email. La
-- `sesion` es un identificador al azar que vive en la pestaña del visitante y
-- se pierde al cerrarla.
--
-- Se puede correr más de una vez sin romper nada.
-- ============================================================================
create table if not exists public.eventos (
  id           bigint generated always as identity primary key,
  creado_en    timestamptz not null default now(),
  tipo         text not null check (tipo in ('visita', 'whatsapp', 'telefono', 'email', 'formulario', 'catalogo', 'brochure')),
  ruta         text not null check (left(ruta, 1) = '/' and char_length(ruta) <= 200),
  sesion       uuid not null,
  origen       text check (char_length(origen) <= 100),
  dispositivo  text not null check (dispositivo in ('computadora', 'celular', 'tablet'))
);

create index if not exists eventos_creado_en_idx on public.eventos (creado_en);

alter table public.eventos enable row level security;

-- El sitio (anónimo) solo puede agregar eventos, nunca leerlos, y no puede
-- elegir la fecha. El panel (con sesión) solo puede leerlos.
revoke all on public.eventos from anon, authenticated;
grant insert (tipo, ruta, sesion, origen, dispositivo) on public.eventos to anon;
grant select on public.eventos to authenticated;

drop policy if exists "eventos_insert_anonimo" on public.eventos;
create policy "eventos_insert_anonimo" on public.eventos
  for insert to anon with check (true);
drop policy if exists "eventos_select_autenticado" on public.eventos;
create policy "eventos_select_autenticado" on public.eventos
  for select to authenticated using (true);

-- Resumen de los últimos p_dias (hoy incluido, hora de Argentina). Se calcula
-- en la base para no traer miles de filas al panel.
create or replace function public.resumen_analitica(p_dias integer)
returns jsonb
language sql stable security invoker set search_path = public
as $$
  with parametros as (
    select (now() at time zone 'America/Argentina/Buenos_Aires')::date as hoy,
           least(greatest(p_dias, 1), 366) as dias
  ),
  ev as (
    select e.*, (e.creado_en at time zone 'America/Argentina/Buenos_Aires')::date as dia,
           e.tipo in ('whatsapp', 'telefono', 'email', 'formulario') as es_contacto
    from eventos e, parametros p
    where e.creado_en >= (p.hoy - (p.dias - 1))::timestamp at time zone 'America/Argentina/Buenos_Aires'
  ),
  sesiones as (
    select sesion, coalesce(max(origen), 'Directo o sin dato') as origen,
           max(dispositivo) as dispositivo, bool_or(es_contacto) as contacto
    from ev group by sesion
  )
  select jsonb_build_object(
    'visitas', (select count(*) from sesiones),
    'paginas_vistas', (select count(*) from ev where tipo = 'visita'),
    'visitas_con_contacto', (select count(*) from sesiones where contacto),
    'por_tipo', (select coalesce(jsonb_object_agg(tipo, n), '{}') from (select tipo, count(*) n from ev group by tipo) t),
    'por_dia', (
      select jsonb_agg(jsonb_build_object('dia', d.dia, 'visitas', coalesce(x.visitas, 0), 'contactos', coalesce(x.contactos, 0)) order by d.dia)
      from (select p.hoy - i as dia from parametros p, generate_series(0, p.dias - 1) i) d
      left join (
        select dia, count(distinct sesion) visitas, count(*) filter (where es_contacto) contactos from ev group by dia
      ) x on x.dia = d.dia
    ),
    'paginas', (select coalesce(jsonb_agg(jsonb_build_object('nombre', ruta, 'visitas', visitas, 'contactos', contactos) order by visitas desc, contactos desc, ruta), '[]') from (
      select ruta, count(*) filter (where tipo = 'visita') visitas, count(*) filter (where es_contacto) contactos
      from ev group by ruta order by 2 desc, 3 desc, 1 limit 15) t),
    'origenes', (select coalesce(jsonb_agg(jsonb_build_object('nombre', origen, 'visitas', visitas, 'contactos', contactos) order by visitas desc, origen), '[]') from (
      select origen, count(*) visitas, count(*) filter (where contacto) contactos from sesiones group by origen order by 2 desc, 1 limit 10) t),
    'dispositivos', (select coalesce(jsonb_agg(jsonb_build_object('nombre', dispositivo, 'visitas', visitas, 'contactos', contactos) order by visitas desc), '[]') from (
      select dispositivo, count(*) visitas, count(*) filter (where contacto) contactos from sesiones group by dispositivo) t)
  );
$$;

revoke execute on function public.resumen_analitica(integer) from public, anon;
grant execute on function public.resumen_analitica(integer) to authenticated;
