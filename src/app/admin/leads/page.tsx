import { LeadsTable } from "./components/LeadsTable";

export default function AdminLeads() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-3xl font-semibold text-ink">Leads</h2>
          <p className="mt-1 text-sm text-muted-foreground">Manage form submissions and inquiries</p>
        </div>
        <button className="rounded-md bg-bronze px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-ink">
          Export CSV
        </button>
      </div>

      <LeadsTable />
    </div>
  );
}