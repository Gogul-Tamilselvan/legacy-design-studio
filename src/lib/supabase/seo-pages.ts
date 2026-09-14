import { supabase } from "./client";

export type SeoMeta = {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  customHeadHtml: string;
};

export type HeroSection = {
  backgroundImage: string;
  heading: string;
  subheading: string;
  formTitle: string;
};

export type ImageSection = {
  image: string;
  heading: string;
  content: string;
};

export type ContentBlock = {
  heading?: string;
  content: string;
};

export type Testimonial = {
  name: string;
  designation: string;
  rating: number;
  content: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type SeoPage = {
  id: string;
  slug: string;
  title: string;
  published: boolean;
  seo: SeoMeta;
  hero: HeroSection;
  why_section: ImageSection;
  about_section: ImageSection;
  content_block1: ContentBlock;
  projects: string[]; // project slugs
  content_block2: ContentBlock;
  testimonials: { enabled: boolean; items: Testimonial[] };
  faq: { enabled: boolean; items: FaqItem[] };
  created_at: string;
  updated_at: string;
};

/** Editable fields written from the admin editor. */
export type SeoPageInput = Omit<SeoPage, "id" | "created_at" | "updated_at">;

export const emptySeoPage: SeoPageInput = {
  slug: "",
  title: "",
  published: false,
  seo: { metaTitle: "", metaDescription: "", metaKeywords: "", customHeadHtml: "" },
  hero: { backgroundImage: "", heading: "", subheading: "", formTitle: "" },
  why_section: { image: "", heading: "", content: "" },
  about_section: { image: "", heading: "", content: "" },
  content_block1: { heading: "", content: "" },
  projects: [],
  content_block2: { content: "" },
  testimonials: { enabled: false, items: [] },
  faq: { enabled: false, items: [] },
};

export async function fetchSeoPages(): Promise<SeoPage[]> {
  const { data, error } = await supabase
    .from("seo_pages")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as SeoPage[];
}

export async function fetchSeoPageById(id: string): Promise<SeoPage | null> {
  const { data, error } = await supabase.from("seo_pages").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return (data as SeoPage) ?? null;
}

/** Public: published page by slug. */
export async function fetchPublishedSeoPage(slug: string): Promise<SeoPage | null> {
  const { data, error } = await supabase
    .from("seo_pages")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error) throw error;
  return (data as SeoPage) ?? null;
}

export async function createSeoPage(input: SeoPageInput): Promise<SeoPage> {
  const { data, error } = await supabase.from("seo_pages").insert(input).select().single();
  if (error) throw error;
  return data as SeoPage;
}

export async function updateSeoPage(id: string, input: SeoPageInput): Promise<void> {
  const { data, error } = await supabase
    .from("seo_pages")
    .update({ ...input, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select();
  if (error) throw error;
  if (!data || data.length === 0) {
    throw new Error("Not saved — you must be signed in as an admin (update was blocked).");
  }
}

export async function deleteSeoPage(id: string): Promise<void> {
  const { error } = await supabase.from("seo_pages").delete().eq("id", id);
  if (error) throw error;
}
