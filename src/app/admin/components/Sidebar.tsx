"use client";

import Link from "next/link";
import { LayoutDashboard, Users, FileText, Briefcase, Settings, LogOut } from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Leads", href: "/admin/leads", icon: Users },
  { label: "SEO Manager", href: "/admin/seo", icon: FileText },
  { label: "Projects", href: "/admin/projects", icon: Briefcase },
  { label: "Pages Meta", href: "/admin/pages-meta", icon: Settings },
];

export function Sidebar({ activePath, onSignOut }: { activePath: string; onSignOut?: () => void }) {
  return (
    <aside className="w-64 border-r border-border bg-sand/30 px-4 py-8">
      <div className="mb-8 px-2">
        <h1 className="font-display text-2xl font-semibold text-ink">Admin</h1>
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Control Panel</p>
      </div>

      <nav className="space-y-1">
        {navItems.map((item) => {
          const isActive = activePath === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-bronze text-background font-medium"
                  : "text-ink hover:bg-bronze/10 hover:text-bronze"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {onSignOut && (
        <button
          onClick={onSignOut}
          className="mt-4 flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-ink transition-colors hover:bg-bronze/10 hover:text-bronze"
        >
          <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          Sign out
        </button>
      )}

      <div className="mt-8">
        <div className="rounded-md bg-ink px-3 py-4 text-sm text-background">
          <p className="font-medium">Aadesh & Associates</p>
          <p className="text-xs opacity-70">Est. 1994 · Coimbatore</p>
          <div className="mt-3 border-t border-white/15 pt-3 text-xs">
            <p>Current Version</p>
            <p className="font-mono">v1.0.0</p>
          </div>
        </div>
      </div>
    </aside>
  );
}