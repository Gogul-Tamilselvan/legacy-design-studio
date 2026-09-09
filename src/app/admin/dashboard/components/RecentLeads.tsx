import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

// Dummy data for leads
const recentLeads = [
  { id: "1", name: "Rajesh Kumar", email: "rajesh.kumar@example.com", phone: "+91 98765 43210", type: "Residential", status: "New", date: new Date(2026, 8, 3, 14, 30) },
  { id: "2", name: "Priya Sharma", email: "priya.sharma@example.com", phone: "+91 98765 43211", type: "Villa", status: "Contacted", date: new Date(2026, 8, 2, 10, 15) },
  { id: "3", name: "Design Studio Corp", email: "contact@designstudio.com", phone: "+91 98765 43212", type: "Commercial", status: "New", date: new Date(2026, 8, 1, 9, 45) },
  { id: "4", name: "Arvind Patel", email: "arvind.patel@example.com", phone: "+91 98765 43213", type: "Apartment", status: "Quote Sent", date: new Date(2026, 7, 31, 16, 20) },
  { id: "5", name: "Kavita Menon", email: "kavita.menon@example.com", phone: "+91 98765 43214", type: "Residential", status: "New", date: new Date(2026, 7, 30, 11, 0) },
];

type LeadStatus = "New" | "Contacted" | "Quote Sent" | "In Progress";

const statusColors: Record<LeadStatus, string> = {
  New: "bg-blue-100 text-blue-700",
  Contacted: "bg-amber-100 text-amber-700",
  "Quote Sent": "bg-purple-100 text-purple-700",
  "In Progress": "bg-green-100 text-green-700",
};

export function RecentLeads() {
  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h3 className="font-display text-lg font-semibold text-ink">Recent Leads</h3>
        <button className="text-xs uppercase tracking-[0.2em] text-bronze hover:text-ink">View All</button>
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
            {recentLeads.map((lead) => (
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border-t border-border px-5 py-3">
        <p className="text-xs text-muted-foreground">Showing 5 of 1,248 leads</p>
      </div>
    </div>
  );
}