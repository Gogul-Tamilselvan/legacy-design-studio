"use client";

import Link from "next/link";
import { format, parseISO } from "date-fns";
import { Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { fetchLeads } from "@/lib/supabase/leads";
import type { Lead, LeadStatus } from "@/lib/supabase/types";

const statusColors: Record<LeadStatus, string> = {
  New: "bg-blue-100 text-blue-700",
  Contacted: "bg-amber-100 text-amber-700",
  "Quote Sent": "bg-purple-100 text-purple-700",
  "In Progress": "bg-green-100 text-green-700",
};

export function RecentLeads() {
  const { data: leads = [], isLoading, isError } = useQuery({
    queryKey: ["leads"],
    queryFn: fetchLeads,
  });

  const recent = leads.slice(0, 5);

  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h3 className="font-display text-lg font-semibold text-ink">Recent Leads</h3>
        <Link
          href="/admin/leads"
          className="text-xs uppercase tracking-[0.2em] text-bronze hover:text-ink"
        >
          View All
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-sand/50 text-muted-foreground">
            <tr>
              <th className="px-5 py-3 font-medium">Client</th>
              <th className="px-5 py-3 font-medium">Contact</th>
              <th className="px-5 py-3 font-medium">Type</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-muted-foreground">
                  <Loader2 className="mx-auto h-5 w-5 animate-spin text-bronze" />
                </td>
              </tr>
            ) : isError ? (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-red-600">
                  Couldn&apos;t load leads.
                </td>
              </tr>
            ) : recent.length > 0 ? (
              recent.map((lead: Lead) => (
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
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-muted-foreground">
                  No leads yet — submissions from the contact form will appear here.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="border-t border-border px-5 py-3">
        <p className="text-xs text-muted-foreground">
          Showing {recent.length} of {leads.length} leads
        </p>
      </div>
    </div>
  );
}
