-- ============================================================================
-- Panel autoadministrable Syrius — esquema inicial
-- Ver docs/plan-panel-admin.md para el detalle de cada decisión.
--
-- Contiene, en orden:
--   1. Función utilitaria set_updated_at()
--   2. Tabla categorias (árbol de Productos) + triggers de ruta e integridad
--   3. Tabla servicios
--   4. Tabla productos_destacados
--   5. Tabla clientes
--   6. Tabla linkedin_posts
--   7. Limpieza automática de imágenes en Storage (sin archivos huérfanos)
--   8. Bucket "media" + políticas de Storage
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Utilitario: mantener updated_at al día en cualquier tabla que lo use.
-- ----------------------------------------------------------------------------
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- ============================================================================
-- 2. categorias — árbol completo de /productos (auto-referenciada)
-- ============================================================================
create table categorias (
  id             uuid primary key default gen_random_uuid(),
  parent_id      uuid references categorias(id) on delete restrict,
  slug           text not null,
  ruta           text not null unique, -- la mantiene el trigger de abajo, no se escribe a mano
  tipo           text not null check (tipo in ('rama', 'hoja')),
  orden          integer not null default 0,
  publicado      boolean not null default false,

  -- tarjeta en la grilla del padre
  nombre         text not null,
  resumen        text,

  -- página propia (header)
  titulo_pagina  text not null,
  lead           text,
  imagen         text not null, -- "/images/..." (local) o "productos/archivo.jpg" (Storage)
  imagen_alt     text,

  -- solo hojas: ficha de marca + link a catálogo
  marca          text,
  descripcion    text,
  catalogo_url   text,

  -- solo ramas: columnas de la grilla de hijos (2 o 3)
  columnas       smallint not null default 3 check (columnas in (2, 3)),

  -- opcionales, heredables del padre cuando son null (ver lib/cms/categorias.ts)
  cta_titulo     text,
  cta_texto      text,
  seo_title      text,
  seo_desc       text,

  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),

  constraint categorias_slug_unico_por_padre unique nulls not distinct (parent_id, slug)
);

create index categorias_parent_id_idx on categorias (parent_id);
create index categorias_publicado_idx on categorias (publicado);

comment on table categorias is 'Árbol de categorías de Productos. tipo=rama tiene hijos (grilla); tipo=hoja es una ficha final de producto.';
comment on column categorias.ruta is 'Ruta completa bajo /productos, ej. "elementos-finales-de-control/valvulas/control". La recalculan los triggers categorias_set_ruta / categorias_actualizar_rutas_descendientes.';

-- Una hoja (ficha de producto) no puede tener hijos: no tiene sentido crear
-- una subcategoría "dentro" de una página final.
create or replace function categorias_prevenir_hijos_de_hoja()
returns trigger as $$
declare
  tipo_padre text;
begin
  if new.parent_id is not null then
    select tipo into tipo_padre from categorias where id = new.parent_id;
    if tipo_padre = 'hoja' then
      raise exception 'No se puede crear una subcategoría dentro de una página de producto (esa categoría es una hoja, no una rama).';
    end if;
  end if;
  return new;
end;
$$ language plpgsql;

create trigger trg_categorias_prevenir_hijos_de_hoja
  before insert or update of parent_id on categorias
  for each row execute function categorias_prevenir_hijos_de_hoja();

-- Calcula ruta = ruta_del_padre || '/' || slug (o solo slug si es primer nivel)
-- cada vez que se crea la categoría o cambia su slug/padre.
create or replace function categorias_set_ruta()
returns trigger as $$
declare
  ruta_padre text;
begin
  if new.parent_id is null then
    new.ruta := new.slug;
  else
    select ruta into ruta_padre from categorias where id = new.parent_id;
    if ruta_padre is null then
      raise exception 'La categoría padre indicada no existe.';
    end if;
    new.ruta := ruta_padre || '/' || new.slug;
  end if;
  new.updated_at := now();
  return new;
end;
$$ language plpgsql;

create trigger trg_categorias_set_ruta
  before insert or update of slug, parent_id on categorias
  for each row execute function categorias_set_ruta();

-- Cuando la ruta de una categoría cambia (rename o mover de padre), todos
-- sus descendientes recalculan la suya en cascada, en una sola sentencia.
create or replace function categorias_actualizar_rutas_descendientes()
returns trigger as $$
begin
  with recursive descendientes as (
    select id, new.ruta || '/' || slug as nueva_ruta
    from categorias
    where parent_id = new.id
    union all
    select c.id, d.nueva_ruta || '/' || c.slug
    from categorias c
    join descendientes d on c.parent_id = d.id
  )
  update categorias c
  set ruta = d.nueva_ruta, updated_at = now()
  from descendientes d
  where c.id = d.id;
  return null;
end;
$$ language plpgsql;

create trigger trg_categorias_actualizar_rutas_descendientes
  after update of ruta on categorias
  for each row
  when (old.ruta is distinct from new.ruta)
  execute function categorias_actualizar_rutas_descendientes();

alter table categorias enable row level security;

create policy "categorias_select_publicas" on categorias
  for select to anon using (publicado = true);
create policy "categorias_select_autenticado" on categorias
  for select to authenticated using (true);
create policy "categorias_insert_autenticado" on categorias
  for insert to authenticated with check (true);
create policy "categorias_update_autenticado" on categorias
  for update to authenticated using (true) with check (true);
create policy "categorias_delete_autenticado" on categorias
  for delete to authenticated using (true);

-- ============================================================================
-- 3. servicios
-- ============================================================================
create table servicios (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique,
  titulo           text not null,
  texto            text not null,
  bullets          text[] not null default '{}',
  -- Marca los 3 servicios cuyo texto es obligatorio/no modificable (docs/06).
  -- No bloquea la escritura -son textos del cliente-, el panel solo avisa.
  texto_bloqueado  boolean not null default false,
  orden            integer not null default 0,
  publicado        boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create trigger trg_servicios_updated_at
  before update on servicios
  for each row execute function set_updated_at();

alter table servicios enable row level security;

create policy "servicios_select_publicos" on servicios
  for select to anon using (publicado = true);
create policy "servicios_select_autenticado" on servicios
  for select to authenticated using (true);
create policy "servicios_insert_autenticado" on servicios
  for insert to authenticated with check (true);
create policy "servicios_update_autenticado" on servicios
  for update to authenticated using (true) with check (true);
create policy "servicios_delete_autenticado" on servicios
  for delete to authenticated using (true);

-- ============================================================================
-- 4. productos_destacados
-- ============================================================================
create table productos_destacados (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  nombre       text not null,
  descripcion  text not null,
  imagen       text not null,
  orden        integer not null default 0,
  publicado    boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create trigger trg_productos_destacados_updated_at
  before update on productos_destacados
  for each row execute function set_updated_at();

alter table productos_destacados enable row level security;

create policy "destacados_select_publicos" on productos_destacados
  for select to anon using (publicado = true);
create policy "destacados_select_autenticado" on productos_destacados
  for select to authenticated using (true);
create policy "destacados_insert_autenticado" on productos_destacados
  for insert to authenticated with check (true);
create policy "destacados_update_autenticado" on productos_destacados
  for update to authenticated using (true) with check (true);
create policy "destacados_delete_autenticado" on productos_destacados
  for delete to authenticated using (true);

-- ============================================================================
-- 5. clientes (logos de "Empresas que eligen trabajar con nosotros")
-- ============================================================================
create table clientes (
  id          uuid primary key default gen_random_uuid(),
  nombre      text not null,
  logo        text not null,
  invertir    boolean not null default false,
  escala      numeric not null default 1,
  orden       integer not null default 0,
  publicado   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create trigger trg_clientes_updated_at
  before update on clientes
  for each row execute function set_updated_at();

alter table clientes enable row level security;

create policy "clientes_select_publicos" on clientes
  for select to anon using (publicado = true);
create policy "clientes_select_autenticado" on clientes
  for select to authenticated using (true);
create policy "clientes_insert_autenticado" on clientes
  for insert to authenticated with check (true);
create policy "clientes_update_autenticado" on clientes
  for update to authenticated using (true) with check (true);
create policy "clientes_delete_autenticado" on clientes
  for delete to authenticated using (true);

-- ============================================================================
-- 6. linkedin_posts
-- ============================================================================
create table linkedin_posts (
  id          uuid primary key default gen_random_uuid(),
  url_post    text not null,  -- lo que pegó el usuario, tal cual
  embed_url   text not null,  -- normalizado (ver lib/linkedin.ts), es el que se renderiza
  titulo      text not null default 'Publicación de LinkedIn de SYRIUS Ingeniería SRL',
  orden       integer not null default 0,
  publicado   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create trigger trg_linkedin_posts_updated_at
  before update on linkedin_posts
  for each row execute function set_updated_at();

alter table linkedin_posts enable row level security;

create policy "linkedin_select_publicos" on linkedin_posts
  for select to anon using (publicado = true);
create policy "linkedin_select_autenticado" on linkedin_posts
  for select to authenticated using (true);
create policy "linkedin_insert_autenticado" on linkedin_posts
  for insert to authenticated with check (true);
create policy "linkedin_update_autenticado" on linkedin_posts
  for update to authenticated using (true) with check (true);
create policy "linkedin_delete_autenticado" on linkedin_posts
  for delete to authenticated using (true);

-- ============================================================================
-- 7. Limpieza automática de imágenes en Storage — cero archivos huérfanos.
--
-- Convención: si el valor de la columna de imagen empieza con "/", es una
-- ruta local en /public (no se toca nunca). Si NO empieza con "/", es la
-- ruta de un objeto dentro del bucket "media" (ej. "productos/abc123.jpg")
-- y esta función la borra de storage.objects.
--
-- SECURITY DEFINER: storage.objects tiene sus propias políticas RLS: esta
-- función corre con el owner de la base (no con el rol del usuario), así
-- que la limpieza funciona siempre, sin depender de permisos de Storage del
-- que ejecuta el DELETE/UPDATE.
-- ============================================================================
create or replace function eliminar_imagen_storage(p_ruta text)
returns void as $$
begin
  if p_ruta is not null and left(p_ruta, 1) <> '/' then
    delete from storage.objects where bucket_id = 'media' and name = p_ruta;
  end if;
end;
$$ language plpgsql security definer set search_path = public, storage;

-- Solo la necesitan los triggers de abajo (que no requieren permiso
-- explícito para ejecutarla). Sin este revoke, cualquier usuario
-- `authenticated` podría llamarla directo por RPC y borrar cualquier
-- archivo del bucket "media" a mano, fuera del flujo normal de borrado.
revoke execute on function eliminar_imagen_storage(text) from public, authenticated, anon;

-- categorias.imagen
create or replace function categorias_borrar_imagen()
returns trigger as $$
begin
  perform eliminar_imagen_storage(old.imagen);
  return old;
end;
$$ language plpgsql;

create trigger trg_categorias_borrar_imagen_al_eliminar
  after delete on categorias
  for each row execute function categorias_borrar_imagen();

create or replace function categorias_borrar_imagen_reemplazada()
returns trigger as $$
begin
  if old.imagen is distinct from new.imagen then
    perform eliminar_imagen_storage(old.imagen);
  end if;
  return new;
end;
$$ language plpgsql;

create trigger trg_categorias_borrar_imagen_al_reemplazar
  after update of imagen on categorias
  for each row execute function categorias_borrar_imagen_reemplazada();

-- productos_destacados.imagen
create or replace function destacados_borrar_imagen()
returns trigger as $$
begin
  perform eliminar_imagen_storage(old.imagen);
  return old;
end;
$$ language plpgsql;

create trigger trg_destacados_borrar_imagen_al_eliminar
  after delete on productos_destacados
  for each row execute function destacados_borrar_imagen();

create or replace function destacados_borrar_imagen_reemplazada()
returns trigger as $$
begin
  if old.imagen is distinct from new.imagen then
    perform eliminar_imagen_storage(old.imagen);
  end if;
  return new;
end;
$$ language plpgsql;

create trigger trg_destacados_borrar_imagen_al_reemplazar
  after update of imagen on productos_destacados
  for each row execute function destacados_borrar_imagen_reemplazada();

-- clientes.logo
create or replace function clientes_borrar_logo()
returns trigger as $$
begin
  perform eliminar_imagen_storage(old.logo);
  return old;
end;
$$ language plpgsql;

create trigger trg_clientes_borrar_logo_al_eliminar
  after delete on clientes
  for each row execute function clientes_borrar_logo();

create or replace function clientes_borrar_logo_reemplazado()
returns trigger as $$
begin
  if old.logo is distinct from new.logo then
    perform eliminar_imagen_storage(old.logo);
  end if;
  return new;
end;
$$ language plpgsql;

create trigger trg_clientes_borrar_logo_al_reemplazar
  after update of logo on clientes
  for each row execute function clientes_borrar_logo_reemplazado();

-- ============================================================================
-- 8. Bucket de Storage "media" + políticas
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "media_lectura_publica" on storage.objects
  for select to public using (bucket_id = 'media');
create policy "media_insert_autenticado" on storage.objects
  for insert to authenticated with check (bucket_id = 'media');
create policy "media_update_autenticado" on storage.objects
  for update to authenticated using (bucket_id = 'media');
create policy "media_delete_autenticado" on storage.objects
  for delete to authenticated using (bucket_id = 'media');
