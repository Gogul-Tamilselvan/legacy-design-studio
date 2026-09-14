"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Edit, Trash2, ExternalLink, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchSeoPages, createSeoPage, deleteSeoPage, emptySeoPage } from "@/lib/supabase/seo-pages";

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export function SeoPagesList() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [creating, setCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const { data: pages = [], isLoading, isError } = useQuery({
    queryKey: ["seo-pages"],
    queryFn: fetchSeoPages,
  });

  const create = useMutation({
    mutationFn: () =>
      createSeoPage({ ...emptySeoPage, title: newTitle.trim(), slug: slugify(newTitle) }),
    onSuccess: (page) => {
      queryClient.invalidateQueries({ queryKey: ["seo-pages"] });
      setCreating(false);
      setNewTitle("");
      router.push(`/admin/seo/${page.id}`);
    },
    onError: (err: unknown) => toast.error(err instanceof Error ? err.message : "Create failed."),
  });

  const del = useMutation({
    mutationFn: (id: string) => deleteSeoPage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seo-pages"] });
      toast.success("Page deleted.");
    },
    onError: (err: unknown) => toast.error(err instanceof Error ? err.message : "Delete failed."),
  });

  return (
    <div className="space-y-4">
      {/* Create bar */}
      {creating ? (
        <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center">
          <input
            autoFocus
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Page title (e.g. Best Interior Designers in Coimbatore)"
            className="flex-1 rounded-md border border-border bg-background px-4 py-2.5 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
          />
          <span className="text-xs text-muted-foreground">/{slugify(newTitle) || "…"}</span>
          <div className="flex gap-2">
            <button
              onClick={() => newTitle.trim() && create.mutate()}
              disabled={create.isPending || !newTitle.trim()}
              className="inline-flex items-center gap-2 rounded-md bg-bronze px-4 py-2 text-sm font-medium text-background hover:bg-ink disabled:opacity-60"
            >
              {create.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              Create
            </button>
            <button
              onClick={() => setCreating(false)}
              className="rounded-md border border-border px-4 py-2 text-sm text-ink hover:bg-sand"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setCreating(true)}
          className="inline-flex items-center gap-2 rounded-md bg-bronze px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-ink"
        >
          <Plus className="h-4 w-4" />
          New SEO Page
        </button>
      )}

      {/* List */}
      <div className="rounded-lg border border-border bg-card">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-5 w-5 animate-spin text-bronze" />
          </div>
        ) : isError ? (
          <p className="p-6 text-sm text-red-600">
            Couldn&apos;t load SEO pages. Ensure the <code>seo_pages</code> table exists and you&apos;re signed in.
          </p>
        ) : pages.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted-foreground">
            No SEO pages yet. Create your first landing page above.
          </p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-sand/50 text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">Page</th>
                <th className="px-5 py-3 font-medium">URL</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {pages.map((p) => (
                <tr key={p.id} className="hover:bg-sand/30">
                  <td className="px-5 py-3 font-medium text-ink">{p.title || "Untitled"}</td>
                  <td className="px-5 py-3 text-muted-foreground">/{p.slug}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[0.625rem] font-medium ${
                        p.published ? "bg-green-100 text-green-700" : "bg-sand text-muted-foreground"
                      }`}
                    >
                      {p.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <a
                        href={`/${p.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-md p-1.5 text-muted-foreground hover:bg-sand hover:text-ink"
                        aria-label="Preview page"
                        title={p.published ? "Open the live page" : "Publish to view live"}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <Link
                        href={`/admin/seo/${p.id}`}
                        className="rounded-md p-1.5 text-muted-foreground hover:bg-sand hover:text-bronze"
                        aria-label="Edit page"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => {
                          if (confirm(`Delete "${p.title || p.slug}"?`)) del.mutate(p.id);
                        }}
                        className="rounded-md p-1.5 text-muted-foreground hover:bg-sand hover:text-red-600"
                        aria-label="Delete page"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
