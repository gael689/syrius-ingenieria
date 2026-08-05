import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";

/**
 * Todo lo que cuelga de este layout requiere sesión y datos siempre al día
 * — nunca se prerenderiza como página estática (ni con credenciales
 * cargadas: es contenido detrás de login, no una página pública cacheable).
 */
export const dynamic = "force-dynamic";

/**
 * Verificación real de sesión (no solo la del proxy — Next es explícito en
 * que el proxy es un chequeo optimista, no una capa de autorización). Todo
 * lo que cuelga de este layout ya está protegido.
 */
export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  return <AdminShell email={user.email ?? "Sesión activa"}>{children}</AdminShell>;
}
