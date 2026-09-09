import { DashboardStats } from "./components/DashboardStats";
import { RecentLeads } from "./components/RecentLeads";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-3xl font-semibold text-ink">Dashboard</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Welcome back, Aadesh. Here's what's happening with your studio today.
        </p>
      </div>

      <DashboardStats />

      <RecentLeads />
    </div>
  );
}