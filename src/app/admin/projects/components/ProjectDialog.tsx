"use client";

import { useState } from "react";
import { toast } from "sonner";
import { X, Loader2, ImageIcon, ChevronRight, ChevronLeft, ExternalLink } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { createProject, updateProject } from "@/lib/supabase/projects";
import { uploadProjectImage } from "@/lib/supabase/storage";
import {
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
  PROJECT_ASPECT_RATIOS,
  type Project,
  type ProjectInput,
} from "@/lib/supabase/types";

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const emptyInput: ProjectInput = {
  slug: "",
  name: "",
  category: "Residential",
  location: "",
  year: "",
  program: "",
  area: "",
  status: "Completed",
  cover: "",
  story_image: "",
  description: "",
  aspect_ratio: "aspect-[16/11]",
  head_html: "",
  materials: [],
  gallery: [],
  published: true,
  sort: 0,
};

const label = "mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground";
const field =
  "w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze";

/** Single image field: preview + remove, a URL input, and an upload link. */
function ImageInput({
  value,
  onChange,
  placeholderLabel,
}: {
  value: string;
  onChange: (url: string) => void;
  placeholderLabel?: string;
}) {
  const [uploading, setUploading] = useState(false);

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadProjectImage(file);
      onChange(url);
      toast.success("Image uploaded.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div>
      <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-md border border-dashed border-border bg-sand/40">
        {value ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => onChange("")}
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-ink/70 text-background hover:bg-ink"
              aria-label="Remove image"
            >
              <X className="h-4 w-4" />
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            {uploading ? <Loader2 className="h-6 w-6 animate-spin" /> : <ImageIcon className="h-6 w-6" />}
            <span className="text-xs">{uploading ? "Uploading…" : placeholderLabel ?? "No image"}</span>
          </div>
        )}
      </div>
      <input
        className={`${field} mt-2`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/projects/… or https://…"
      />
      <label className="mt-1 inline-block cursor-pointer text-xs text-bronze underline underline-offset-2 hover:text-ink">
        Upload file
        <input type="file" accept="image/*" className="hidden" onChange={onFile} disabled={uploading} />
      </label>
    </div>
  );
}

export function ProjectDialog({
  project,
  onClose,
}: {
  project?: Project | null;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const editing = Boolean(project);
  const [step, setStep] = useState<1 | 2>(1);
  const [saving, setSaving] = useState(false);
  const [slugTouched, setSlugTouched] = useState(editing);

  const [form, setForm] = useState<ProjectInput>(
    project
      ? {
          slug: project.slug,
          name: project.name,
          category: project.category,
          location: project.location,
          year: project.year,
          program: project.program,
          area: project.area,
          status: project.status,
          cover: project.cover,
          story_image: project.story_image,
          description: project.description,
          aspect_ratio: project.aspect_ratio || "aspect-[16/11]",
          head_html: project.head_html || "",
          materials: project.materials,
          gallery: project.gallery,
          published: project.published,
          sort: project.sort,
        }
      : emptyInput,
  );

  const set = <K extends keyof ProjectInput>(key: K, value: ProjectInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onNameChange = (value: string) =>
    setForm((f) => ({ ...f, name: value, slug: slugTouched ? f.slug : slugify(value) }));

  const setGallery = (index: number, url: string) =>
    setForm((f) => {
      const g = [...f.gallery];
      if (url) g[index] = url;
      else g.splice(index, 1);
      return { ...f, gallery: g };
    });

  const save = async () => {
    if (!form.name.trim() || !form.slug.trim()) {
      toast.error("Title and slug are required.");
      setStep(1);
      return;
    }
    setSaving(true);
    try {
      if (editing && project) {
        await updateProject(project.id, form);
        toast.success("Project updated.");
      } else {
        await createProject(form);
        toast.success("Project created.");
      }
      queryClient.invalidateQueries({ queryKey: ["admin-projects"] });
      queryClient.invalidateQueries({ queryKey: ["published-projects"] });
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/50 p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-background shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-border px-6 py-5">
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">
              {editing ? "Edit Project" : "New Project"}
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Step {step} of 2 — {step === 1 ? "Basic info" : "Media & details"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {editing && (
              <a
                href={`/projects/${form.slug}`}
                target="_blank"
                rel="noreferrer"
                title={form.published ? "Open the live page" : "Publish to view live"}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-muted-foreground hover:text-ink"
              >
                <ExternalLink className="h-4 w-4" /> Preview
              </a>
            )}
            <button onClick={onClose} className="text-muted-foreground hover:text-ink" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 border-b border-border text-center text-xs uppercase tracking-[0.2em]">
          <button
            onClick={() => setStep(1)}
            className={`border-b-2 py-3 transition-colors ${
              step === 1 ? "border-ink font-semibold text-ink" : "border-transparent text-muted-foreground"
            }`}
          >
            1. Basic info
          </button>
          <button
            onClick={() => setStep(2)}
            className={`border-b-2 py-3 transition-colors ${
              step === 2 ? "border-ink font-semibold text-ink" : "border-transparent text-muted-foreground"
            }`}
          >
            2. Media &amp; details
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 1 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={label}>Title *</label>
                <input className={field} value={form.name} onChange={(e) => onNameChange(e.target.value)} />
              </div>
              <div>
                <label className={label}>Slug *</label>
                <input
                  className={field}
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    set("slug", slugify(e.target.value));
                  }}
                />
                <p className="mt-1 text-xs text-muted-foreground">Auto-generated from title</p>
              </div>
              <div>
                <label className={label}>Category</label>
                <select className={field} value={form.category} onChange={(e) => set("category", e.target.value)}>
                  {PROJECT_CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={label}>Status</label>
                <select className={field} value={form.status} onChange={(e) => set("status", e.target.value)}>
                  {PROJECT_STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={label}>Year</label>
                <input className={field} value={form.year} onChange={(e) => set("year", e.target.value)} />
              </div>
              <div>
                <label className={label}>Location</label>
                <input className={field} value={form.location} onChange={(e) => set("location", e.target.value)} />
              </div>
              <div>
                <label className={label}>Program</label>
                <input className={field} value={form.program} onChange={(e) => set("program", e.target.value)} />
              </div>
              <div>
                <label className={label}>Area</label>
                <input className={field} value={form.area} onChange={(e) => set("area", e.target.value)} />
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <label className={label}>Cover image</label>
                <ImageInput value={form.cover} onChange={(url) => set("cover", url)} placeholderLabel="Cover" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={label}>Aspect ratio</label>
                  <select
                    className={field}
                    value={form.aspect_ratio}
                    onChange={(e) => set("aspect_ratio", e.target.value)}
                  >
                    {PROJECT_ASPECT_RATIOS.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={label}>Materials</label>
                  <input
                    className={field}
                    value={form.materials.join(", ")}
                    onChange={(e) =>
                      set(
                        "materials",
                        e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                      )
                    }
                    placeholder="Reinforced Concrete, Structural Steel, …"
                  />
                  <p className="mt-1 text-xs text-muted-foreground">Comma-separated</p>
                </div>
              </div>

              <div>
                <label className={label}>Description</label>
                <textarea
                  className={`${field} resize-y`}
                  rows={5}
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                />
              </div>

              <div>
                <label className={label}>Custom head HTML (optional)</label>
                <textarea
                  className={`${field} resize-y font-mono text-xs`}
                  rows={4}
                  spellCheck={false}
                  value={form.head_html}
                  onChange={(e) => set("head_html", e.target.value)}
                  placeholder={'<meta name="robots" content="index, follow">'}
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Raw meta tags, schema markup, canonical URL etc. injected into <code>&lt;head&gt;</code>
                </p>
              </div>

              <div>
                <label className={label}>Gallery images (up to 4)</label>
                <div className="grid grid-cols-2 gap-4">
                  {[0, 1, 2, 3].map((i) => (
                    <ImageInput
                      key={i}
                      value={form.gallery[i] ?? ""}
                      onChange={(url) => setGallery(i, url)}
                      placeholderLabel={`Image ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-md border border-border bg-sand/30 px-4 py-3">
                <div>
                  <p className="font-medium text-ink">Published</p>
                  <p className="text-xs text-muted-foreground">Show on the public site</p>
                </div>
                <button
                  type="button"
                  onClick={() => set("published", !form.published)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    form.published ? "bg-green-500" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      form.published ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-border px-6 py-4">
          {step === 1 ? (
            <>
              <button
                onClick={onClose}
                className="rounded-md border border-border px-5 py-2.5 text-sm text-ink hover:bg-sand"
              >
                Cancel
              </button>
              <button
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-background hover:bg-charcoal"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm text-ink hover:bg-sand"
              >
                <ChevronLeft className="h-4 w-4" /> Back
              </button>
              <button
                onClick={save}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-background hover:bg-charcoal disabled:opacity-60"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                {editing ? "Save changes" : "Create project"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
