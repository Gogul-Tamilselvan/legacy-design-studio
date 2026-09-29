// Shared types for Supabase-backed entities.

export type LeadStatus = "New" | "Contacted" | "Quote Sent" | "In Progress";

export const LEAD_STATUSES: LeadStatus[] = ["New", "Contacted", "Quote Sent", "In Progress"];

/** A contact-form submission / sales lead as stored in the `leads` table. */
export type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: string; // project type (Residential, Commercial, Villa, Apartment, …)
  status: LeadStatus;
  message: string | null;
  created_at: string; // ISO timestamptz
};

/** Fields accepted when a new lead is submitted from the public site. */
export type NewLead = {
  name: string;
  email: string;
  phone: string;
  type: string;
  message?: string | null;
  website?: string; // Honeypot field (must remain empty)
};

/** Per-page metadata + raw <head> HTML, stored in the `page_meta` table. */
export type PageMeta = {
  id: string; // home | about | services | projects | contact
  label: string;
  path: string;
  title: string;
  description: string;
  head_html: string;
  published: boolean;
  updated_at: string;
};

/** Fields the admin can edit for a page. */
export type PageMetaUpdate = {
  title: string;
  description: string;
  head_html: string;
  published: boolean;
};

/** A portfolio project (case study), stored in the `projects` table. */
export type Project = {
  id: string;
  slug: string;
  name: string;
  category: string;
  location: string;
  year: string;
  program: string;
  area: string;
  status: string;
  cover: string;
  story_image: string;
  description: string;
  aspect_ratio: string;
  head_html: string;
  materials: string[];
  gallery: string[];
  published: boolean;
  sort: number;
  created_at: string;
  updated_at: string;
};

/** Editable fields when creating / updating a project from the admin. */
export type ProjectInput = {
  slug: string;
  name: string;
  category: string;
  location: string;
  year: string;
  program: string;
  area: string;
  status: string;
  cover: string;
  story_image: string;
  description: string;
  aspect_ratio: string;
  head_html: string;
  materials: string[];
  gallery: string[];
  published: boolean;
  sort: number;
};

export const PROJECT_CATEGORIES = ["Residential", "Commercial", "Interior", "Landscape", "Villa", "Apartment"];
export const PROJECT_STATUSES = ["Completed", "Ongoing", "Concept"];
export const PROJECT_ASPECT_RATIOS = [
  "aspect-[16/11]",
  "aspect-[16/9]",
  "aspect-[4/3]",
  "aspect-[3/2]",
  "aspect-[1/1]",
  "aspect-[4/5]",
];
