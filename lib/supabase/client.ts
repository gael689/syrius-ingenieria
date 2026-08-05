"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/lib/cms/database.types";
import { getSupabaseEnv } from "@/lib/supabase/env";

/** Cliente de Supabase para Client Components del panel (`/admin/**`). */
export function createClient() {
  const { url, anonKey } = getSupabaseEnv();
  return createBrowserClient<Database>(url, anonKey);
}
