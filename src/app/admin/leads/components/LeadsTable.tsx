"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Search, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Dummy data for leads
const allLeads = [
  { id: "1", name: "Rajesh Kumar", email: "rajesh.kumar@example.com", phone: "+91 98765 43210", type: "Residential", status: "New", date: new Date(2026, 8, 3, 14, 30) },
  { id: "2", name: "Priya Sharma", email: "priya.sharma@example.com", phone: "+91 98765 43211", type: "Villa", status: "Contacted", date: new Date(2026, 8, 2, 10, 15) },
  { id: "3", name: "Design Studio Corp", email: "contact@designstudio.com", phone: "+91 98765 43212", type: "Commercial", status: "New", date: new Date(2026, 8, 1, 9, 45) },
  { id: "4", name: "Arvind Patel", email: "arvind.patel@example.com", phone: "+91 98765 43213", type: "Apartment", status: "Quote Sent", date: new Date(2026, 7, 31, 16, 20) },
  { id: "5", name: "Kavita Menon", email: "kavita.menon@example.com", phone: "+91 98765 43214", type: "Residential", status: "New", date: new Date(2026, 7, 30, 11, 0) },
  { id: "6", name: "Suresh Reddy", email: "suresh.reddy@example.com", phone: "+91 98765 43215", type: "Villa", status: "In Progress", date: new Date(2026, 7, 29, 15, 0) },
  { id: "7", name: "Neha Gupta", email: "neha.gupta@example.com", phone: "+91 98765 43216", type: "Residential", status: "New", date: new Date(2026, 7, 28, 13, 45) },
  { id: "8", name: "Mumbai Interiors", email: "hello@mumbainteriors.com", phone: "+91 98765 43217", type: "Commercial", status: "Contacted", date: new Date(2026, 7, 27, 10, 30) },
  { id: "9", name: "Divya Krishnan", email: "divya.krishnan@example.com", phone: "+91 98765 43218", type: "Apartment", status: "New", date: new Date(2026, 7, 26, 16, 15) },
  { id: "10", name: "Chennai Luxury Homes", email: "info@chennailuxury.com", phone: "+91 98765 43219", type: "Villa", status: "Quote Sent", date: new Date(2026, 7, 25, 14, 0) },
  { id: "11", name: "Vikram Singh", email: "vikram.singh@example.com", phone: "+91 98765 43220", type: "Residential", status: "New", date: new Date(2026, 7, 24, 11, 45) },
  { id: "12", name: "Green Spaces Design", email: "contact@greenspaces.com", phone: "+91 98765 43221", type: "Commercial", status: "New", date: new Date(2026, 7, 23, 9, 30) },
];

type LeadStatus = "New" | "Contacted" | "Quote Sent" | "In Progress";

const statusColors: Record<LeadStatus, string> = {
  New: "bg-blue-100 text-blue-700",
  Contacted: "bg-amber-100 text-amber-700",
  "Quote Sent": "bg-purple-100 text-purple-700",
  "In Progress": "bg-green-100 text-green-700",
};

const projectTypes = ["All", "Residential", "Commercial", "Villa", "Apartment"];
const statuses = ["All", "New", "Contacted", "Quote Sent", "In Progress"];

export function LeadsTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredLeads = allLeads.filter((lead) => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "All" || lead.type === filterType;
    const matchesStatus = filterStatus === "All" || lead.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const paginatedLeads = filteredLeads.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);

  return (
    <div className="space-y-4 rounded-lg border border-border bg-card">
      {/* Filters */}
      <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-md border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
            />
          </div>
          <Filter className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="flex gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="rounded-md border border-border bg-background px-3 py-2.5 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
          >
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-md border border-border bg-background px-3 py-2.5 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-sand/50 text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">Client</th>
              <th className="px-5 py-3 font-medium">Contact</th>
              <th className="px-5 py-3 font-medium">Type</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedLeads.length > 0 ? (
              paginatedLeads.map((lead) => (
                <tr key={lead.id} className="group hover:bg-sand/30">
                  <td className="px-5 py-3">
                    <div className="font-medium text-ink">{lead.name}</div>
                    <div className="text-xs text-muted-foreground">{lead.type}</div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="text-ink">{lead.email}</div>
                    <div className="text-xs text-muted-foreground">{lead.phone}</div>
                  </td>
                  <td className="px-5 py-3 text-ink">{lead.type}</td>
                  <td className="px-5 py-3">
                    <Badge className={`rounded-full ${statusColors[lead.status as LeadStatus]}`}>
                      {lead.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {format(lead.date, "MMM dd, yyyy")}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button className="text-bronze hover:text-ink">View</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-muted-foreground">
                  No leads found matching your filters
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between border-t border-border px-5 py-4">
        <p className="text-xs text-muted-foreground">
          Showing {Math.min((currentPage - 1) * itemsPerPage + 1, filteredLeads.length)}-
          {Math.min(currentPage * itemsPerPage, filteredLeads.length)} of {filteredLeads.length} leads
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="rounded-md border border-border bg-background px-3 py-2 text-sm text-ink disabled:opacity-50 disabled:cursor-not-allowed hover:bg-sand"
          >
            Previous
          </button>
          <span className="text-sm text-ink">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="rounded-md border border-border bg-background px-3 py-2 text-sm text-ink disabled:opacity-50 disabled:cursor-not-allowed hover:bg-sand"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}