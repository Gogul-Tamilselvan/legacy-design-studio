"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { Search, Filter, Loader2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { fetchLeads, updateLeadStatus } from "@/lib/supabase/leads";
import { LEAD_STATUSES, type Lead, type LeadStatus } from "@/lib/supabase/types";

const statusColors: Record<LeadStatus, string> = {
  New: "bg-blue-100 text-blue-700",
  Contacted: "bg-amber-100 text-amber-700",
  "Quote Sent": "bg-purple-100 text-purple-700",
  "In Progress": "bg-green-100 text-green-700",
};

const projectTypes = ["All", "Residential", "Commercial", "Villa", "Apartment"];
const statuses = ["All", ...LEAD_STATUSES];

export function LeadsTable() {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const { data: leads = [], isLoading, isError } = useQuery({
    queryKey: ["leads"],
    queryFn: fetchLeads,
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: LeadStatus }) => updateLeadStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["leads"] }),
  });

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "All" || lead.type === filterType;
    const matchesStatus = filterStatus === "All" || lead.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / itemsPerPage));
  const page = Math.min(currentPage, totalPages);
  const paginatedLeads = filteredLeads.slice((page - 1) * itemsPerPage, page * itemsPerPage);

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
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-md border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
            />
          </div>
          <Filter className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="flex gap-2">
          <select
            value={filterType}
            onChange={(e) => {
              setFilterType(e.target.value);
              setCurrentPage(1);
            }}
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
            onChange={(e) => {
              setFilterStatus(e.target.value);
              setCurrentPage(1);
            }}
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
            {isLoading ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-muted-foreground">
                  <Loader2 className="mx-auto h-5 w-5 animate-spin text-bronze" />
                  <span className="mt-2 block">Loading leads…</span>
                </td>
              </tr>
            ) : isError ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-red-600">
                  Couldn&apos;t load leads. Check the Supabase connection and try again.
                </td>
              </tr>
            ) : paginatedLeads.length > 0 ? (
              paginatedLeads.map((lead: Lead) => (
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
                    <Badge className={`rounded-full ${statusColors[lead.status]}`}>{lead.status}</Badge>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {format(parseISO(lead.created_at), "MMM dd, yyyy")}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <select
                      value={lead.status}
                      onChange={(e) =>
                        statusMutation.mutate({ id: lead.id, status: e.target.value as LeadStatus })
                      }
                      className="rounded-md border border-border bg-background px-2 py-1 text-xs text-ink outline-none focus:border-bronze"
                    >
                      {LEAD_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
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
          Showing {filteredLeads.length === 0 ? 0 : (page - 1) * itemsPerPage + 1}-
          {Math.min(page * itemsPerPage, filteredLeads.length)} of {filteredLeads.length} leads
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="rounded-md border border-border bg-background px-3 py-2 text-sm text-ink hover:bg-sand disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-sm text-ink">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="rounded-md border border-border bg-background px-3 py-2 text-sm text-ink hover:bg-sand disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
