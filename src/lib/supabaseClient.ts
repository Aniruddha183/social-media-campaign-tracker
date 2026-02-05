import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Ensure we have the keys before creating the client to avoid runtime errors
// Using fallbacks for build-time safety
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase URL or Key is missing. Using placeholders.");
}

export const supabase = createClient(
  supabaseUrl || "https://placeholder-project.supabase.co",
  supabaseAnonKey || "placeholder-key",
);
