import { supabase } from "./client";

const BUCKET = "project-images";
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

/**
 * Verify binary magic bytes to ensure file content actually matches an allowed image format.
 */
async function validateImageMagicBytes(file: File): Promise<boolean> {
  const slice = file.slice(0, 16);
  const buffer = await slice.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  if (bytes.length < 4) return false;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return true;

  // PNG: 89 50 4E 47
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return true;

  // WEBP: RIFF (bytes 0-3) + WEBP (bytes 8-11)
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return true;
  }

  // AVIF / ISO BMFF container: 'ftyp' at offset 4
  if (
    bytes.length >= 8 &&
    bytes[4] === 0x66 && // 'f'
    bytes[5] === 0x74 && // 't'
    bytes[6] === 0x79 && // 'y'
    bytes[7] === 0x70    // 'p'
  ) {
    return true;
  }

  return false;
}

/**
 * Upload an image file to the public `project-images` bucket and return its
 * public URL. Files are namespaced by a timestamp to avoid collisions.
 */
export async function uploadProjectImage(file: File): Promise<string> {
  // Validate file size
  if (file.size > MAX_FILE_SIZE) {
    throw new Error("File size exceeds 10MB limit.");
  }

  // Validate MIME type header
  if (file.type && !ALLOWED_MIME_TYPES.has(file.type.toLowerCase())) {
    throw new Error("Invalid file type. Only JPG, PNG, WEBP, and AVIF images are permitted.");
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  if (!["jpg", "jpeg", "png", "webp", "avif"].includes(ext)) {
    throw new Error("Invalid file extension. Only .jpg, .jpeg, .png, .webp, and .avif are allowed.");
  }

  // Deep validation: verify binary magic bytes
  const isValidHeader = await validateImageMagicBytes(file);
  if (!isValidHeader) {
    throw new Error("File contents do not match a recognized valid image format.");
  }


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

