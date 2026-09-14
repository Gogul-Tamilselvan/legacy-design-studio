import { createClient } from "@supabase/supabase-js";

/**
 * Browser Supabase client, using the public URL + publishable (anon) key.
 * Safe to expose to the client — access is governed by Row Level Security
 * policies defined in the database (see supabase/schema.sql).
 */
const supabaseUrl = process.env["NEXT_PUBLIC_SUPABASE_URL"];
const supabaseKey = process.env["NEXT_PUBLIC_SUPABASE_ANON_KEY"];

if (!supabaseUrl || !supabaseKey) {
  // Surfaced at import time so a missing env var fails loudly in dev.
  throw new Error(
    "Missing Supabase env vars. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local",
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
