"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const pages = [
  { id: "about" as const, label: "About Page", path: "/about" },
  { id: "services" as const, label: "Services Page", path: "/services" },
  { id: "contact" as const, label: "Contact Page", path: "/contact" },
] as const;

// Dummy meta data for main pages
const pageMeta = {
  about: {
    title: "About Aadesh Interiors — Our Story & Philosophy",
    description: "Learn about our 30+ years of experience, design philosophy, and commitment to craftsmanship.",
    slug: "about",
    published: true,
  },
  services: {
    title: "Our Services — Complete Interior Design Solutions",
    description: "From concept to completion, we offer comprehensive interior design services for residential and commercial spaces.",
    slug: "services",
    published: true,
  },
  contact: {
    title: "Contact Aadesh Interiors — Start Your Interior Design Project",
    description: "Get in touch with our experienced team. We're ready to bring your interior design vision to life.",
    slug: "contact",
    published: true,
  },
};

type PageMetaState = typeof pageMeta;
type PageMetaId = keyof PageMetaState;

export function PagesMetaForm() {
  const [formData, setFormData] = useState<PageMetaState>(pageMeta);
  const [savedPage, setSavedPage] = useState<string | null>(null);

  const handleInputChange = (pageId: PageMetaId, field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [pageId]: {
        ...prev[pageId],
        [field]: value,
      },
    }));
  };

  const handleSave = (pageId: string) => {
    setSavedPage(pageId);
    setTimeout(() => setSavedPage(null), 2000);
  };

  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="border-b border-border px-5 py-4">
        <h3 className="font-display text-lg font-semibold text-ink">Edit Page Metadata</h3>
      </div>

      <div className="divide-y divide-border">
        {pages.map((page) => {
          const data = formData[page.id as keyof PageMetaState];

          return (
            <div key={page.id} className="p-5 hover:bg-sand/30">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-ink">{page.label}</h4>
                  <p className="text-xs text-muted-foreground">{page.path}</p>
                </div>
                {savedPage === page.id && (
                  <span className="flex items-center gap-1 text-sm font-medium text-green-700">
                    <Check className="h-4 w-4" />
                    Saved
                  </span>
                )}
                <button
                  onClick={() => handleSave(page.id)}
                  className="rounded-md bg-bronze px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-ink"
                >
                  Save Changes
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Page Title
                  </label>
                  <input
                    type="text"
                    value={data.title}
                    onChange={(e) => handleInputChange(page.id, "title", e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Page Description
                  </label>
                  <textarea
                    value={data.description}
                    onChange={(e) => handleInputChange(page.id, "description", e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    URL Slug
                  </label>
                  <div className="flex rounded-md border border-border bg-background">
                    <span className="flex items-center px-3 text-muted-foreground">/</span>
                    <input
                      type="text"
                      value={data.slug}
                      onChange={(e) => handleInputChange(page.id, "slug", e.target.value.replace(/\s+/g, "-").toLowerCase())}
                      className="flex-1 rounded-r-md px-3 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
                    />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">Will be used as the page URL</p>
                </div>

                <div className="flex items-center justify-between rounded-md border border-border bg-sand/30 px-4 py-3">
                  <div>
                    <p className="font-medium text-ink">Published</p>
                    <p className="text-xs text-muted-foreground">Control whether this page is publicly visible</p>
                  </div>
                  <button
                    onClick={() => handleInputChange(page.id, "published", !data.published)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      data.published ? "bg-green-500" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        data.published ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}