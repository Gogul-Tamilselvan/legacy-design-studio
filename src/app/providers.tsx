"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Loader } from "@/components/Loader";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/supabase/auth";

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const pathname = usePathname();
  // The admin area has its own shell — skip the public site chrome (loading
  // animation, nav, footer, smooth scroll, floating contact) entirely.
  const isAdmin = pathname?.startsWith("/admin");

  // Register image caching service worker
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          // Keep service worker updated in the background
          reg.update().catch(() => {});
        })
        .catch((err) => {
          console.debug("ServiceWorker registration skipped:", err);
        });
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        {isAdmin ? (
          <>
            {children}
            <Toaster position="bottom-right" />
          </>
        ) : (
          <>
            <SmoothScroll />
            <Loader />
            <Nav />
            <main>{children}</main>
            <Footer />
            <FloatingContact />
            <Toaster position="bottom-right" />
          </>
        )}
      </AuthProvider>
    </QueryClientProvider>
  );
}
