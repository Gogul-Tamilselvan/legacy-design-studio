"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { X, Loader2, ImageIcon, Plus, Trash2, ExternalLink } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { updateSeoPage, type SeoPage, type SeoPageInput, type Testimonial, type FaqItem } from "@/lib/supabase/seo-pages";
import { uploadProjectImage } from "@/lib/supabase/storage";
import { fetchAllProjects } from "@/lib/supabase/projects";
import { CKEditorField } from "@/components/admin/CKEditorField";


const label = "mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground";
const field =
  "w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze";

/** Image URL + upload + preview. */
function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [uploading, setUploading] = useState(false);
  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      onChange(await uploadProjectImage(file));
      toast.success("Image uploaded.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };
  return (
    <div className="flex items-start gap-4">
      {/* Fixed-size thumbnail so the preview never blows up on wide layouts */}
      <div className="relative flex h-24 w-32 shrink-0 items-center justify-center overflow-hidden rounded-md border border-dashed border-border bg-sand/40">
        {value ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => onChange("")}
              className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-ink/70 text-background hover:bg-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center gap-1 text-muted-foreground">
            {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImageIcon className="h-5 w-5" />}
            <span className="text-[0.6rem]">{uploading ? "Uploading…" : "No image"}</span>
          </div>
        )}
      </div>
      <div className="flex-1">
        <input className={field} value={value} onChange={(e) => onChange(e.target.value)} placeholder="Image URL" />
        <label className="mt-1.5 inline-block cursor-pointer text-xs text-bronze underline underline-offset-2 hover:text-ink">
          Upload image
          <input type="file" accept="image/*" className="hidden" onChange={onFile} disabled={uploading} />
        </label>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-border bg-card p-6">
      <h3 className="mb-4 font-display text-lg font-semibold text-ink">{title}</h3>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function SeoPageEditor({ page }: { page: SeoPage }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);

  const { data: allProjects = [] } = useQuery({
    queryKey: ["admin-projects"],
    queryFn: fetchAllProjects,
  });

  const [form, setForm] = useState<SeoPageInput>({
    slug: page.slug,
    title: page.title,
    published: page.published,
    seo: page.seo,
    hero: page.hero,
    why_section: page.why_section,
    about_section: page.about_section,
    content_block1: page.content_block1,
    projects: page.projects ?? [],
    content_block2: page.content_block2,
    testimonials: page.testimonials ?? { enabled: false, items: [] },
    faq: page.faq ?? { enabled: false, items: [] },
  });

  // Generic nested setters.
  const setTop = <K extends keyof SeoPageInput>(k: K, v: SeoPageInput[K]) => setForm((f) => ({ ...f, [k]: v }));
  const setSeo = (k: keyof SeoPageInput["seo"], v: string) =>
    setForm((f) => ({ ...f, seo: { ...f.seo, [k]: v } }));
  const setHero = (k: keyof SeoPageInput["hero"], v: string) =>
    setForm((f) => ({ ...f, hero: { ...f.hero, [k]: v } }));
  const setWhy = (k: keyof SeoPageInput["why_section"], v: string) =>
    setForm((f) => ({ ...f, why_section: { ...f.why_section, [k]: v } }));
  const setAbout = (k: keyof SeoPageInput["about_section"], v: string) =>
    setForm((f) => ({ ...f, about_section: { ...f.about_section, [k]: v } }));

  const toggleProject = (slug: string) =>
    setForm((f) => {
      const has = f.projects.includes(slug);
      if (has) return { ...f, projects: f.projects.filter((s) => s !== slug) };
      if (f.projects.length >= 8) {
        toast.error("You can select up to 8 projects.");
        return f;
      }
      return { ...f, projects: [...f.projects, slug] };
    });

  // Testimonials
  const addTestimonial = () =>
    setForm((f) => ({
      ...f,
      testimonials: {
        ...f.testimonials,
        items: [...f.testimonials.items, { name: "", designation: "", rating: 5, content: "" }],
      },
    }));
  const setTestimonial = (i: number, patch: Partial<Testimonial>) =>
    setForm((f) => {
      const items = [...f.testimonials.items];
      items[i] = { ...items[i]!, ...patch };
      return { ...f, testimonials: { ...f.testimonials, items } };
    });
  const removeTestimonial = (i: number) =>
    setForm((f) => ({
      ...f,
      testimonials: { ...f.testimonials, items: f.testimonials.items.filter((_, x) => x !== i) },
    }));

  // FAQ
  const addFaq = () =>
    setForm((f) => ({ ...f, faq: { ...f.faq, items: [...f.faq.items, { question: "", answer: "" }] } }));
  const setFaq = (i: number, patch: Partial<FaqItem>) =>
    setForm((f) => {
      const items = [...f.faq.items];
      items[i] = { ...items[i]!, ...patch };
      return { ...f, faq: { ...f.faq, items } };
    });
  const removeFaq = (i: number) =>
    setForm((f) => ({ ...f, faq: { ...f.faq, items: f.faq.items.filter((_, x) => x !== i) } }));

  const save = async () => {
    if (!form.slug.trim()) {
      toast.error("A slug is required.");
      return;
    }
    setSaving(true);
    try {
      await updateSeoPage(page.id, form);
      queryClient.invalidateQueries({ queryKey: ["seo-pages"] });
      toast.success("Page saved.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Sticky header */}
      <div className="sticky top-0 z-10 -mx-6 flex items-center justify-between gap-4 border-b border-border bg-background/95 px-6 py-4 backdrop-blur md:-mx-12 md:px-12">
        <div>
          <button onClick={() => router.push("/admin/seo")} className="text-xs text-muted-foreground hover:text-ink">
            ← SEO Pages
          </button>
          <h2 className="font-display text-2xl font-semibold text-ink">{form.title || "Untitled"}</h2>
          <p className="text-xs text-muted-foreground">/{form.slug}</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`/${form.slug}`}
            target="_blank"
            rel="noreferrer"
            title={form.published ? "Open the live page" : "Publish the page to view it live"}
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm text-ink hover:bg-sand"
          >
            <ExternalLink className="h-4 w-4" /> Preview
          </a>
          <button
            onClick={() => setTop("published", !form.published)}
            className={`rounded-md px-4 py-2 text-sm font-medium ${
              form.published ? "bg-green-100 text-green-700" : "border border-border text-ink hover:bg-sand"
            }`}
          >
            {form.published ? "Published" : "Publish"}
          </button>
          <button
            onClick={save}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-md bg-bronze px-5 py-2 text-sm font-medium text-background hover:bg-ink disabled:opacity-60"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Save Page
          </button>
        </div>
      </div>

      {/* Title + slug */}
      <Section title="Page">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label}>Title</label>
            <input className={field} value={form.title} onChange={(e) => setTop("title", e.target.value)} />
          </div>
          <div>
            <label className={label}>Slug</label>
            <input
              className={field}
              value={form.slug}
              onChange={(e) =>
                setTop("slug", e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""))
              }
            />
          </div>
        </div>
      </Section>

      {/* 1. SEO Meta */}
      <Section title="1. SEO Meta">
        <div>
          <label className={label}>Meta Title</label>
          <input className={field} value={form.seo.metaTitle} onChange={(e) => setSeo("metaTitle", e.target.value)} />
        </div>
        <div>
          <label className={label}>Meta Description</label>
          <textarea className={`${field} resize-y`} rows={2} value={form.seo.metaDescription} onChange={(e) => setSeo("metaDescription", e.target.value)} />
        </div>
        <div>
          <label className={label}>Meta Keywords</label>
          <input className={field} value={form.seo.metaKeywords} onChange={(e) => setSeo("metaKeywords", e.target.value)} placeholder="comma, separated, keywords" />
        </div>
        <div>
          <label className={label}>Custom Head HTML</label>
          <textarea className={`${field} resize-y font-mono text-xs`} rows={4} spellCheck={false} value={form.seo.customHeadHtml} onChange={(e) => setSeo("customHeadHtml", e.target.value)} placeholder='<meta name="robots" content="index, follow">' />
        </div>
      </Section>

      {/* 2. Hero */}
      <Section title="2. Hero Section">
        <div>
          <label className={label}>Background Image</label>
          <ImageField value={form.hero.backgroundImage} onChange={(v) => setHero("backgroundImage", v)} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label}>Heading</label>
            <input className={field} value={form.hero.heading} onChange={(e) => setHero("heading", e.target.value)} />
          </div>
          <div>
            <label className={label}>Form Title</label>
            <input className={field} value={form.hero.formTitle} onChange={(e) => setHero("formTitle", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={label}>Subheading</label>
            <input className={field} value={form.hero.subheading} onChange={(e) => setHero("subheading", e.target.value)} />
          </div>
        </div>
      </Section>

      {/* 3. Why */}
      <Section title="3. Why Choose Us">
        <div>
          <label className={label}>Image</label>
          <ImageField value={form.why_section.image} onChange={(v) => setWhy("image", v)} />
        </div>
        <div>
          <label className={label}>Heading</label>
          <input className={field} value={form.why_section.heading} onChange={(e) => setWhy("heading", e.target.value)} />
        </div>
        <div>
          <label className={label}>Body Content</label>
          <CKEditorField
            value={form.why_section.content}
            onChange={(v) => setWhy("content", v)}
            placeholder="Write Why Choose Us story & highlights..."
            minHeight="220px"
          />
        </div>
      </Section>

      {/* 4. About */}
      <Section title="4. About Us">
        <div>
          <label className={label}>Image</label>
          <ImageField value={form.about_section.image} onChange={(v) => setAbout("image", v)} />
        </div>
        <div>
          <label className={label}>Heading</label>
          <input className={field} value={form.about_section.heading} onChange={(e) => setAbout("heading", e.target.value)} />
        </div>
        <div>
          <label className={label}>Body Content</label>
          <CKEditorField
            value={form.about_section.content}
            onChange={(v) => setAbout("content", v)}
            placeholder="Write About Us story & studio ethos..."
            minHeight="220px"
          />
        </div>
      </Section>

      {/* 5. Content Block 1 */}
      <Section title="5. Content Block 1">
        <div>
          <label className={label}>Heading</label>
          <input className={field} value={form.content_block1.heading ?? ""} onChange={(e) => setTop("content_block1", { ...form.content_block1, heading: e.target.value })} />
        </div>
        <div>
          <label className={label}>Content</label>
          <CKEditorField
            value={form.content_block1.content}
            onChange={(v) => setTop("content_block1", { ...form.content_block1, content: v })}
            placeholder="Write primary editorial SEO content..."
            minHeight="240px"
          />
        </div>
      </Section>

      {/* 6. Projects */}
      <Section title={`6. Projects (${form.projects.length}/8 selected)`}>
        {allProjects.length === 0 ? (
          <p className="text-sm text-muted-foreground">No projects available. Create projects first.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {allProjects.map((p) => {
              const selected = form.projects.includes(p.slug);
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => toggleProject(p.slug)}
                  className={`group relative overflow-hidden rounded-md border-2 text-left transition-colors ${
                    selected ? "border-bronze" : "border-transparent hover:border-border"
                  }`}
                >
                  <div className="relative aspect-[4/3] bg-sand">
                    {p.cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.cover} alt={p.name} className="h-full w-full object-cover" />
                    ) : null}
                    {selected && (
                      <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-bronze text-[0.6rem] font-bold text-background">
                        ✓
                      </span>
                    )}
                  </div>
                  <div className="p-2">
                    <p className="truncate text-xs font-medium text-ink">{p.name}</p>
                    <p className="truncate text-[0.6rem] text-muted-foreground">{p.category}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </Section>

      {/* 7. Content Block 2 */}
      <Section title="7. Content Block 2">
        <div>
          <label className={label}>Content</label>
          <CKEditorField
            value={form.content_block2.content}
            onChange={(v) => setTop("content_block2", { content: v })}
            placeholder="Write secondary editorial SEO content..."
            minHeight="240px"
          />
        </div>
      </Section>

      {/* 8. Testimonials */}
      <Section title="8. Testimonials">
        <label className="flex items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            checked={form.testimonials.enabled}
            onChange={(e) => setTop("testimonials", { ...form.testimonials, enabled: e.target.checked })}
          />
          Show testimonials section on this page
        </label>
        {form.testimonials.items.map((t, i) => (
          <div key={i} className="rounded-md border border-border p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">Testimonial {i + 1}</span>
              <button onClick={() => removeTestimonial(i)} className="text-muted-foreground hover:text-red-600">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input className={field} placeholder="Customer name" value={t.name} onChange={(e) => setTestimonial(i, { name: e.target.value })} />
              <input className={field} placeholder="Designation / Company" value={t.designation} onChange={(e) => setTestimonial(i, { designation: e.target.value })} />
              <select className={field} value={t.rating} onChange={(e) => setTestimonial(i, { rating: Number(e.target.value) })}>
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>{r} ★</option>
                ))}
              </select>
              <textarea className={`${field} resize-y sm:col-span-2`} rows={2} placeholder="Testimonial content" value={t.content} onChange={(e) => setTestimonial(i, { content: e.target.value })} />
            </div>
          </div>
        ))}
        <button onClick={addTestimonial} className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-ink hover:bg-sand">
          <Plus className="h-4 w-4" /> Add testimonial
        </button>
      </Section>

      {/* 9. FAQ */}
      <Section title="9. FAQ">
        <label className="flex items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            checked={form.faq.enabled}
            onChange={(e) => setTop("faq", { ...form.faq, enabled: e.target.checked })}
          />
          Show FAQ section on this page
        </label>
        {form.faq.items.map((q, i) => (
          <div key={i} className="rounded-md border border-border p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">FAQ {i + 1}</span>
              <button onClick={() => removeFaq(i)} className="text-muted-foreground hover:text-red-600">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              <input className={field} placeholder="Question" value={q.question} onChange={(e) => setFaq(i, { question: e.target.value })} />
              <textarea className={`${field} resize-y`} rows={3} placeholder="Answer" value={q.answer} onChange={(e) => setFaq(i, { answer: e.target.value })} />
            </div>
          </div>
        ))}
        <button onClick={addFaq} className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-ink hover:bg-sand">
          <Plus className="h-4 w-4" /> Add FAQ
        </button>
      </Section>
    </div>
  );
}
