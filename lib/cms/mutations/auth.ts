"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { error as errorResultado } from "@/lib/cms/types";
import type { ResultadoAccion } from "@/lib/cms/types";

const loginSchema = z.object({
  email: z.string().trim().email("Ingresá un email válido."),
  password: z.string().min(1, "Ingresá tu contraseña."),
});

export async function iniciarSesion(
  _prevState: ResultadoAccion | null,
  formData: FormData
): Promise<ResultadoAccion> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return errorResultado(parsed.error.issues[0].message);
  }

  const supabase = await createClient();
  const { error: signInError } = await supabase.auth.signInWithPassword(parsed.data);

  if (signInError) {
    return errorResultado("Email o contraseña incorrectos. Revisá y probá de nuevo.");
  }

  redirect("/admin");
}

export async function cerrarSesion() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
