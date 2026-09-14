import { supabase } from "./client";
import type { PageMeta, PageMetaUpdate } from "./types";

/** Fetch all managed pages. */
export async function fetchPageMeta(): Promise<PageMeta[]> {
  const { data, error } = await supabase.from("page_meta").select("*").order("id");
  if (error) throw error;
  return (data ?? []) as PageMeta[];
}

/** Fetch a single page's meta by id (home/about/services/projects/contact). */
export async function fetchPageMetaById(id: string): Promise<PageMeta | null> {
  const { data, error } = await supabase.from("page_meta").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return (data as PageMeta) ?? null;
}

/**
 * Build a Next.js Metadata object for a page from the DB row, falling back to
 * the provided defaults if the row is missing or Supabase is unreachable.
 * Safe to call from a server `generateMetadata`.
 */
export async function metadataForPage(
  id: string,
  fallback: { title: string; description: string },
): Promise<{ title: string; description: string; openGraph: { title: string; description: string; type: "website" }; twitter: { card: "summary_large_image" } }> {
  let title = fallback.title;
  let description = fallback.description;
  try {
    const meta = await fetchPageMetaById(id);
    if (meta) {
      if (meta.title.trim()) title = meta.title;
      if (meta.description.trim()) description = meta.description;
    }
  } catch {
    // Ignore — use fallbacks so the page still renders.
  }
  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image" },
  };
}

/** Update the editable fields for a page. */
export async function updatePageMeta(id: string, patch: PageMetaUpdate): Promise<void> {
  const { data, error } = await supabase
    .from("page_meta")
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select();
  if (error) throw error;
  // With RLS, an unauthorized update returns no error but affects 0 rows.
  if (!data || data.length === 0) {
    throw new Error("Not saved — you must be signed in as an admin (update was blocked).");
  }
}
