
import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

function createPublicSupabaseClient() {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    throw new Error("Missing Supabase environment variables.");
  }

  return createClient<Database>(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(
          input instanceof Request ? input.headers : undefined,
        );

        if (init?.headers) {
          new Headers(init.headers).forEach((value, name) =>
            headers.set(name, value),
          );
        }

        if (
          (key.startsWith("sb_publishable_") ||
            key.startsWith("sb_secret_")) &&
          headers.get("Authorization") === `Bearer ${key}`
        ) {
          headers.delete("Authorization");
        }

        headers.set("apikey", key);

        return fetch(input, { ...init, headers });
      },
    },
  });
}

export const getPublicUniversities = createServerFn({
  method: "GET",
}).handler(async () => {
  const supabase = createPublicSupabaseClient();

  const [universities, programs] = await Promise.all([
    supabase.from("universities").select("*").order("name"),
    supabase.from("programs").select("*"),
  ]);

  if (universities.error) throw universities.error;
  if (programs.error) throw programs.error;

  return {
    universities: universities.data,
    programs: programs.data,
  };
});

export const getPublicDocumentGuides = createServerFn({
  method: "GET",
}).handler(async () => {
  const supabase = createPublicSupabaseClient();

  const { data, error } = await supabase
    .from("document_guides")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) throw error;

  return data;
});
