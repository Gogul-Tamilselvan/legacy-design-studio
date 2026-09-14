"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Sidebar } from "./components/Sidebar";
import { useAuth } from "@/lib/supabase/auth";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, loading, signOut } = useAuth();

  const isLoginRoute = pathname === "/admin/login";

  // Redirect unauthenticated users to the login page (except on the login page).
  useEffect(() => {
    if (!loading && !session && !isLoginRoute) {
      router.replace("/admin/login");
    }
  }, [loading, session, isLoginRoute, router]);

  // The login page renders on its own, without the admin chrome/gate.
  if (isLoginRoute) {
    return <>{children}</>;
  }

  // While checking the session, or before a redirect completes, show a loader.
  if (loading || !session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-bronze" />
      </div>
    );
  }

  const activePath = pathname === "/admin" ? "/admin/dashboard" : pathname;

  const handleSignOut = async () => {
    await signOut();
    router.replace("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activePath={activePath} onSignOut={handleSignOut} />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[1400px] px-6 py-8 md:px-12">{children}</div>
      </main>
    </div>
  );
}
