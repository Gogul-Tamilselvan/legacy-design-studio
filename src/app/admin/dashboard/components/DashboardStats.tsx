import { Users, Mail, Briefcase, Calendar } from "lucide-react";
import { cn } from "@/lib/cn";

const stats = [
  { label: "Total Leads", value: "1,248", change: "+12%", icon: Users, trend: "up" as const },
  { label: "Pending Leads", value: "43", change: "-2", icon: Mail, trend: "down" as const },
  { label: "Projects Completed", value: "217", change: "+5", icon: Briefcase, trend: "up" as const },
  { label: "Active Projects", value: "28", change: "+2", icon: Calendar, trend: "up" as const },
] as const;

function TrendBadge({ trend }: { trend: "up" | "down" }) {
  const isUp = trend === "up";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.625rem] font-medium",
        isUp ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700",
      )}
    >
      {isUp ? "↑" : "↓"} {trend === "up" ? "+15%" : "-8%"}
    </span>
  );
}

export function DashboardStats() {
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
            <div className="mt-4 flex items-center gap-2">
              <TrendBadge trend={stat.trend} />
              <p className="text-xs text-muted-foreground">vs last month</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}