import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import type { LinkedInPost } from "@/lib/cms/types";
import type { Database } from "@/lib/cms/database.types";

export async function getLinkedInPosts(supabase?: SupabaseClient<Database>): Promise<LinkedInPost[]> {
  const cliente = supabase ?? (await createClient());
  const { data, error } = await cliente
    .from("linkedin_posts")
    .select("*")
    .order("orden", { ascending: true });

  if (error) throw new Error(error.message);
  return data;
}

export async function getLinkedInPostPorId(id: string): Promise<LinkedInPost | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("linkedin_posts")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}
