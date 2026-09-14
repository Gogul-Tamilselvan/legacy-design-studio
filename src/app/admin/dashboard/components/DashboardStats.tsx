"use client";

import { Users, Mail, PhoneCall, Hammer } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { fetchLeads } from "@/lib/supabase/leads";

export function DashboardStats() {
  const { data: leads = [], isLoading } = useQuery({
    queryKey: ["leads"],
    queryFn: fetchLeads,
  });

  const count = (status?: string) =>
    status ? leads.filter((l) => l.status === status).length : leads.length;
  const val = (n: number) => (isLoading ? "…" : n.toLocaleString());

  // Every card is derived from real Supabase lead data.
  const stats = [
    { label: "Total Leads", value: val(count()), icon: Users },
    { label: "New Leads", value: val(count("New")), icon: Mail },
    { label: "Contacted", value: val(count("Contacted")), icon: PhoneCall },
    { label: "In Progress", value: val(count("In Progress")), icon: Hammer },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="rounded-lg border border-border bg-card p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</p>
                <p className="mt-2 font-display text-3xl font-semibold text-ink">{stat.value}</p>
              </div>
              <div className="rounded-md bg-sand p-2.5">
                <Icon className="h-5 w-5 text-ink" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
