"use client";

import { Sidebar } from "./components/Sidebar";
import { usePathname } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Determine active nav item based on path
  const activePath = pathname === "/admin" ? "/admin/dashboard" : pathname;

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activePath={activePath} />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[1400px] px-6 py-8 md:px-12">{children}</div>
      </main>
    </div>
  );
}