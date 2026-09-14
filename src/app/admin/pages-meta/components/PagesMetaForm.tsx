"use client";

import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPageMeta, updatePageMeta } from "@/lib/supabase/page-meta";
import type { PageMeta, PageMetaUpdate } from "@/lib/supabase/types";

type Draft = Record<string, PageMetaUpdate>;

export function PagesMetaForm() {
  const queryClient = useQueryClient();
  const { data: pages = [], isLoading, isError } = useQuery({
    queryKey: ["page_meta"],
    queryFn: fetchPageMeta,
  });

  // Local editable copy, seeded from the fetched rows.
  const [draft, setDraft] = useState<Draft>({});
  const [savedId, setSavedId] = useState<string | null>(null);

  useEffect(() => {
    if (pages.length === 0) return;
    setDraft((prev) => {
      const next: Draft = { ...prev };
      for (const p of pages as PageMeta[]) {
        if (!next[p.id]) {
          next[p.id] = {
            title: p.title,
            description: p.description,
            head_html: p.head_html,
            published: p.published,
          };
        }
      }
      return next;
    });
  }, [pages]);

  const mutation = useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: PageMetaUpdate }) => updatePageMeta(id, patch),
    onSuccess: (_data, variables) => {
      setSavedId(variables.id);
      setTimeout(() => setSavedId(null), 2000);
      queryClient.invalidateQueries({ queryKey: ["page_meta"] });
      toast.success("Saved.");
    },
    onError: (err: unknown) => {
      const msg = err instanceof Error ? err.message : "Save failed";
      toast.error(`Couldn't save: ${msg}`);
    },
  });

  const setField = (id: string, field: keyof PageMetaUpdate, value: string | boolean) => {
    setDraft((prev) => ({ ...prev, [id]: { ...prev[id]!, [field]: value } }));
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center rounded-lg border border-border bg-card py-16">
        <Loader2 className="h-5 w-5 animate-spin text-bronze" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-border bg-card p-6 text-sm text-red-600">
        Couldn&apos;t load page metadata. Ensure the <code>page_meta</code> table exists in Supabase.
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="border-b border-border px-5 py-4">
        <h3 className="font-display text-lg font-semibold text-ink">Edit Page Metadata</h3>
      </div>

      <div className="divide-y divide-border">
        {(pages as PageMeta[]).map((page) => {
          const data = draft[page.id];
          if (!data) return null;
          const saving = mutation.isPending && mutation.variables?.id === page.id;

          return (
            <div key={page.id} className="p-5 hover:bg-sand/30">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <h4 className="font-medium text-ink">{page.label}</h4>
                  <p className="text-xs text-muted-foreground">{page.path}</p>
                </div>
                <div className="flex items-center gap-3">
                  {savedId === page.id && (
                    <span className="flex items-center gap-1 text-sm font-medium text-green-700">
                      <Check className="h-4 w-4" />
                      Saved
                    </span>
                  )}
                  <button
                    onClick={() => mutation.mutate({ id: page.id, patch: data })}
                    disabled={saving}
                    className="flex items-center gap-2 rounded-md bg-bronze px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-ink disabled:opacity-60"
                  >
                    {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                    {saving ? "Saving…" : "Save Changes"}
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Page Title
                  </label>
                  <input
                    type="text"
                    value={data.title}
                    onChange={(e) => setField(page.id, "title", e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Page Description
                  </label>
                  <textarea
                    value={data.description}
                    onChange={(e) => setField(page.id, "description", e.target.value)}
                    className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
                    rows={3}
                  />
                </div>

                {/* Raw HTML injected into <head> */}
                <div>
                  <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Custom head HTML
                  </label>
                  <textarea
                    value={data.head_html}
                    onChange={(e) => setField(page.id, "head_html", e.target.value)}
                    spellCheck={false}
                    placeholder={`<meta name="robots" content="index, follow" />\n<link rel="canonical" href="https://…" />\n<script type="application/ld+json">{ … }</script>`}
                    className="w-full rounded-md border border-border bg-background px-4 py-3 font-mono text-xs text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
                    rows={6}
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    Raw HTML placed inside this page&apos;s <code>&lt;head&gt;</code> — meta tags, canonical links,
                    verification tags, JSON-LD, analytics, etc. Only trusted markup should be pasted here.
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-md border border-border bg-sand/30 px-4 py-3">
                  <div>
                    <p className="font-medium text-ink">Published</p>
                    <p className="text-xs text-muted-foreground">Control whether this page is publicly visible</p>
                  </div>
                  <button
                    onClick={() => setField(page.id, "published", !data.published)}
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
