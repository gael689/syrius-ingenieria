-- ============================================================================
-- Hardening de seguridad — corrige lo que marcó el linter de Supabase
-- (get_advisors) después de cargar 0001_init.sql en el proyecto real.
-- ============================================================================

-- Fija search_path en las funciones del esquema público (cierra el WARN
-- "Function Search Path Mutable" del linter de seguridad).
alter function public.set_updated_at() set search_path = public;
alter function public.categorias_prevenir_hijos_de_hoja() set search_path = public;
alter function public.categorias_set_ruta() set search_path = public;
alter function public.categorias_actualizar_rutas_descendientes() set search_path = public;
alter function public.categorias_borrar_imagen() set search_path = public;
alter function public.categorias_borrar_imagen_reemplazada() set search_path = public;
alter function public.destacados_borrar_imagen() set search_path = public;
alter function public.destacados_borrar_imagen_reemplazada() set search_path = public;
alter function public.clientes_borrar_logo() set search_path = public;
alter function public.clientes_borrar_logo_reemplazado() set search_path = public;

-- eliminar_imagen_storage es SECURITY DEFINER y por defecto es invocable por
-- cualquiera (incluido "anon" sin sesión) vía /rest/v1/rpc/eliminar_imagen_storage,
-- lo que permitiría borrar cualquier archivo del bucket "media" sin login.
-- Solo lo necesitan los triggers, que corren con el rol "authenticated" (las
-- tablas que los disparan solo permiten delete/update a authenticated).
revoke execute on function public.eliminar_imagen_storage(text) from public;
revoke execute on function public.eliminar_imagen_storage(text) from anon;
grant execute on function public.eliminar_imagen_storage(text) to authenticated;

-- El bucket "media" es público: servir objetos por URL ya bypassea RLS por
-- completo (confirmado en la doc de Storage: "Public buckets... effectively
-- bypasses access controls for both retrieving and serving files"). Esta
-- policy solo habilitaba listar el contenido completo del bucket sin login,
-- sin aportar nada a la lectura de imágenes que ya funciona igual sin ella.
drop policy if exists "media_lectura_publica" on storage.objects;
