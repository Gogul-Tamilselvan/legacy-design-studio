"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, Edit, Trash2, Loader2, Plus, ExternalLink } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { fetchAllProjects, deleteProject } from "@/lib/supabase/projects";
import type { Project } from "@/lib/supabase/types";
import { ProjectDialog } from "./ProjectDialog";

const statusColors: Record<string, string> = {
  Completed: "bg-green-100 text-green-700",
  Ongoing: "bg-amber-100 text-amber-700",
  Concept: "bg-sand text-muted-foreground",
  Published: "bg-green-100 text-green-700",
  Draft: "bg-sand text-muted-foreground",
};

export function ProjectsTable() {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  // null = closed; "new" = create; Project = edit that project.
  const [dialog, setDialog] = useState<Project | "new" | null>(null);

  const { data: projects = [], isLoading, isError } = useQuery({
    queryKey: ["admin-projects"],
    queryFn: fetchAllProjects,
  });

  const del = useMutation({
    mutationFn: (id: string) => deleteProject(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-projects"] });
      toast.success("Project deleted.");
    },
    onError: (err: unknown) => toast.error(err instanceof Error ? err.message : "Delete failed."),
  });

  const types = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

  const filtered = projects.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "All" || p.category === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-4 rounded-lg border border-border bg-card">
      {/* Filters */}
      <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-md border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="rounded-md border border-border bg-background px-3 py-2.5 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
          >
            {types.map((t) => (
              <option key={t} value={t}>
                {t === "All" ? "All Types" : t}
              </option>
            ))}
          </select>
          <button
            onClick={() => setDialog("new")}
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-bronze px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-ink"
          >
            <Plus className="h-4 w-4" />
            Add New Project
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-sand/50 text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">Project</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 font-medium">Location</th>
              <th className="px-5 py-3 font-medium">Year</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-muted-foreground">
                  <Loader2 className="mx-auto h-5 w-5 animate-spin text-bronze" />
                </td>
              </tr>
            ) : isError ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-red-600">
                  Couldn&apos;t load projects. Ensure the <code>projects</code> table exists and you&apos;re signed in.
                </td>
              </tr>
            ) : filtered.length > 0 ? (
              filtered.map((project: Project) => (
                <tr key={project.id} className="group hover:bg-sand/30">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md bg-sand">
                        {project.cover ? (
                          <Image
                            src={project.cover}
                            alt={project.name}
                            width={100}
                            height={100}
                            className="h-full w-full object-cover transition-transform group-hover:scale-105"
                          />
                        ) : null}
                      </div>
                      <div>
                        <div className="font-medium text-ink">{project.name}</div>
                        <div className="text-xs text-muted-foreground">/{project.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-ink">{project.category}</td>
                  <td className="px-5 py-4 text-ink">{project.location || "—"}</td>
                  <td className="px-5 py-4 text-ink">{project.year || "—"}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[0.625rem] font-medium ${
                        project.published
                          ? statusColors[project.status] ?? "bg-green-100 text-green-700"
                          : "bg-sand text-muted-foreground"
                      }`}
                    >
                      {project.published ? project.status : "Draft"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <a
                        href={`/projects/${project.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-md p-1.5 text-muted-foreground hover:bg-sand hover:text-ink"
                        aria-label={`Preview ${project.name}`}
                        title={project.published ? "Open the live page" : "Publish to view live"}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <button
                        onClick={() => setDialog(project)}
                        className="rounded-md p-1.5 text-muted-foreground hover:bg-sand hover:text-bronze"
                        aria-label={`Edit ${project.name}`}
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete "${project.name}"? This cannot be undone.`)) {
                            del.mutate(project.id);
                          }
                        }}
                        className="rounded-md p-1.5 text-muted-foreground hover:bg-sand hover:text-red-600"
                        aria-label={`Delete ${project.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-muted-foreground">
                  No projects yet. Use “Add New Project” to create one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-border px-5 py-4">
        <p className="text-xs text-muted-foreground">Showing {filtered.length} projects</p>
      </div>

      {dialog !== null && (
        <ProjectDialog
          project={dialog === "new" ? null : dialog}
          onClose={() => setDialog(null)}
        />
      )}
    </div>
  );
}
