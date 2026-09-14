import { supabase } from "./client";

const BUCKET = "project-images";

/**
 * Upload an image file to the public `project-images` bucket and return its
 * public URL. Files are namespaced by a timestamp to avoid collisions.
 */
export async function uploadProjectImage(file: File): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const safe = file.name.replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase().slice(0, 40);
  const path = `${Date.now()}-${safe || "image"}.${ext}`;

  const options: { cacheControl: string; upsert: boolean; contentType?: string } = {
    cacheControl: "3600",
    upsert: false,
  };
  if (file.type) options.contentType = file.type;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, options);
  if (error) {
    const msg = error.message?.toLowerCase() ?? "";
    if (msg.includes("bucket") && (msg.includes("not found") || msg.includes("exist"))) {
      throw new Error(
        `Storage bucket "${BUCKET}" is missing. Create it in Supabase (Storage → New bucket, public) and run supabase/storage.sql.`,
      );
    }
    if (msg.includes("row-level security") || msg.includes("policy") || msg.includes("unauthorized")) {
      throw new Error("Upload blocked — sign in to the admin, then run supabase/storage.sql to add the upload policy.");
    }
    throw error;
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
