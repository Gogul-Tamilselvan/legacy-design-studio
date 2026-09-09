"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const pages = [
  { id: "home" as const, label: "Home Page", path: "/" },
  { id: "about" as const, label: "About Page", path: "/about" },
  { id: "services" as const, label: "Services Page", path: "/services" },
  { id: "projects" as const, label: "Projects Page", path: "/projects" },
  { id: "contact" as const, label: "Contact Page", path: "/contact" },
] as const;

// Dummy SEO data
const seoData = {
  home: {
    title: "Aadesh & Associates — Interior Design & Architecture, Coimbatore",
    description: "Interior design and architecture practice in Coimbatore. Three decades of family craftsmanship behind residential, commercial, office and turnkey interiors.",
    ogTitle: "Aadesh & Associates — Interior Design & Architecture",
    ogDescription: "Three decades of family craftsmanship behind premium interiors",
    keywords: "interior design, coimbatore, residential design, commercial design, office interiors, turnkey",
  },
  about: {
    title: "About Aadesh Interiors — Our Story & Philosophy",
    description: "Learn about our 30+ years of experience, design philosophy, and commitment to craftsmanship.",
    ogTitle: "About Aadesh Interiors",
    ogDescription: "Our story, values, and commitment to exceptional design",
    keywords: "about Aadesh Interiors, design philosophy, interior design Chennai",
  },
  services: {
    title: "Our Services — Complete Interior Design Solutions",
    description: "From concept to completion, we offer comprehensive interior design services for residential and commercial spaces.",
    ogTitle: "Our Services",
    ogDescription: "Comprehensive interior design solutions from concept to completion",
    keywords: "interior design services, residential design, commercial interiors, turnkey solutions",
  },
  projects: {
    title: "Our Projects — Showcase of Our Best Work",
    description: "Explore our portfolio of residential, villa, apartment, and commercial interior design projects.",
    ogTitle: "Our Projects",
    ogDescription: "A showcase of our best interior design projects",
    keywords: "interior design portfolio, best projects, design showcase, chennai interiors",
  },
  contact: {
    title: "Contact Aadesh Interiors — Start Your Interior Design Project",
    description: "Get in touch with our experienced team. We're ready to bring your interior design vision to life.",
    ogTitle: "Contact Us",
    ogDescription: "Let's discuss your interior design project",
    keywords: "contact interior design, chennai design studio, interior designer contact",
  },
};

type SEOFormState = typeof seoData;
type SEOPageId = keyof SEOFormState;

export function SEOForm() {
  const [formData, setFormData] = useState<SEOFormState>(seoData);
  const [savedPage, setSavedPage] = useState<string | null>(null);

  const handleInputChange = (pageId: SEOPageId, field: string, value: string) => {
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
        <h3 className="font-display text-lg font-semibold text-ink">Select Page to Edit</h3>
      </div>

      <div className="divide-y divide-border">
        {pages.map((page) => {
          const data = formData[page.id as keyof SEOFormState];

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
                    Meta Title
                  </label>
                  <input
                    type="text"
                    value={data.title}
                    onChange={(e) => handleInputChange(page.id, "title", e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
                    placeholder="Enter meta title"
                  />
                  <p className="mt-1 text-xs text-muted-foreground">Recommended: 50-60 characters</p>
                </div>

                <div>
                  <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Meta Description
                  </label>
                  <textarea
                    value={data.description}
                    onChange={(e) => handleInputChange(page.id, "description", e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
                    rows={3}
                    placeholder="Enter meta description"
                  />
                  <p className="mt-1 text-xs text-muted-foreground">Recommended: 150-160 characters</p>
                </div>

                <div>
                  <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Open Graph Title
                  </label>
                  <input
                    type="text"
                    value={data.ogTitle}
                    onChange={(e) => handleInputChange(page.id, "ogTitle", e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
                    placeholder="Enter OG title"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Open Graph Description
                  </label>
                  <textarea
                    value={data.ogDescription}
                    onChange={(e) => handleInputChange(page.id, "ogDescription", e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
                    rows={3}
                    placeholder="Enter OG description"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Keywords
                  </label>
                  <input
                    type="text"
                    value={data.keywords}
                    onChange={(e) => handleInputChange(page.id, "keywords", e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
                    placeholder="Enter keywords (comma separated)"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}