"use client";

import { useState } from "react";
import { Search, MoreVertical, Eye, Edit, Trash2 } from "lucide-react";
import Image from "next/image";

// Dummy project data (matching the real projects)
const projects = [
  { id: "1", name: "The Azure Residences", type: "Residential", location: "Chennai", year: "2025", cover: "/assets/project-1.jpg", status: "Published" },
  { id: "2", name: "Green Valley Villa", type: "Villa", location: "Ooty", year: "2024", cover: "/assets/project-2.jpg", status: "Published" },
  { id: "3", name: "Urban Loft", type: "Apartment", location: "Chennai", year: "2024", cover: "/assets/project-3.jpg", status: "Published" },
  { id: "4", name: "Coastal Retreat", type: "Villa", location: "Mahabalipuram", year: "2023", cover: "/assets/project-4.jpg", status: "Published" },
  { id: "5", name: "Heritage Restoration", type: "Commercial", location: "Chennai", year: "2023", cover: "/assets/project-5.jpg", status: "Published" },
  { id: "6", name: "ModernMinimal", type: "Apartment", location: "Bangalore", year: "2023", cover: "/assets/project-6.jpg", status: "Published" },
  { id: "7", name: "Forest House", type: "Villa", location: "Coorg", year: "2022", cover: "/assets/project-7.jpg", status: "Published" },
  { id: "8", name: "City Office", type: "Commercial", location: "Chennai", year: "2022", cover: "/assets/project-8.jpg", status: "Published" },
];

type ProjectStatus = "Published" | "Draft" | "Archived";

const statusColors: Record<ProjectStatus, string> = {
  Published: "bg-green-100 text-green-700",
  Draft: "bg-sand text-muted-foreground",
  Archived: "bg-gray-100 text-gray-700",
};

export function ProjectsTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "All" || project.type === filterType;
    const matchesStatus = filterStatus === "All" || project.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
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
            <option value="All">All Types</option>
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
            <option value="Villa">Villa</option>
            <option value="Apartment">Apartment</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-md border border-border bg-background px-3 py-2.5 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
          >
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            <option value="Archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-sand/50 text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">Project</th>
              <th className="px-5 py-3 font-medium">Type</th>
              <th className="px-5 py-3 font-medium">Location</th>
              <th className="px-5 py-3 font-medium">Year</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredProjects.map((project) => (
              <tr key={project.id} className="group hover:bg-sand/30">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md">
                      <Image
                        src={project.cover}
                        alt={project.name}
                        width={100}
                        height={100}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                    <div>
                      <div className="font-medium text-ink">{project.name}</div>
                      <div className="text-xs text-muted-foreground">{project.location}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 text-ink">{project.type}</td>
                <td className="px-5 py-4 text-ink">{project.location}</td>
                <td className="px-5 py-4 text-ink">{project.year}</td>
                <td className="px-5 py-4">
                  <span className={`rounded-full px-2.5 py-0.5 text-[0.625rem] font-medium ${statusColors[project.status as ProjectStatus]}`}>
                    {project.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button className="rounded-md p-1.5 text-muted-foreground hover:bg-sand hover:text-ink">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="rounded-md p-1.5 text-muted-foreground hover:bg-sand hover:text-bronze">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="rounded-md p-1.5 text-muted-foreground hover:bg-sand hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button className="rounded-md p-1.5 text-muted-foreground hover:bg-sand hover:text-ink">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between border-t border-border px-5 py-4">
        <p className="text-xs text-muted-foreground">Showing {filteredProjects.length} projects</p>
        <div className="flex items-center gap-2">
          <button
            disabled
            className="rounded-md border border-border bg-background px-3 py-2 text-sm text-ink disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <span className="text-sm text-ink">Page 1 of 1</span>
          <button
            disabled
            className="rounded-md border border-border bg-background px-3 py-2 text-sm text-ink disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}