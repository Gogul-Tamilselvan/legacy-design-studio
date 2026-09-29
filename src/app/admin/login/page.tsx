"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/lib/supabase/auth";
import { Turnstile } from "@/components/Turnstile";

export default function AdminLoginPage() {
  const router = useRouter();
  const { session, loading, signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Already signed in → go straight to the dashboard.
  useEffect(() => {
    if (!loading && session) router.replace("/admin/dashboard");
  }, [loading, session, router]);

  const handleVerifyCaptcha = useCallback((token: string) => {
    setCaptchaToken(token);
    setError(null);
  }, []);

  const handleExpireCaptcha = useCallback(() => {
    setCaptchaToken(null);
  }, []);

  const handleErrorCaptcha = useCallback(() => {
    setCaptchaToken(null);
    setError("Captcha validation failed to load. Please refresh.");
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!captchaToken) {
      setError("Please complete the Cloudflare security check before signing in.");
      return;
    }

    setSubmitting(true);

    try {
      // 1. Verify Turnstile token with server endpoint
      const verifyRes = await fetch("/api/auth/verify-turnstile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: captchaToken }),
      });

      const verifyData = await verifyRes.json().catch(() => ({}));

      if (!verifyRes.ok || !verifyData.success) {
        setError(verifyData.error || "Security verification failed. Please try again.");
        setCaptchaToken(null);
        setSubmitting(false);
        return;
      }

      // 2. Perform authentication with Supabase
      const { error: signInError } = await signIn(email.trim(), password);
      if (signInError) {
        setError(signInError);
        setCaptchaToken(null);
        setSubmitting(false);
        return;
      }

      router.replace("/admin/dashboard");
    } catch {
      setError("An unexpected error occurred during login. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="text-[0.7rem] uppercase tracking-[0.28em] text-bronze">Aadesh &amp; Associates</p>
          <h1 className="mt-3 font-display text-2xl font-semibold text-ink">Admin sign in</h1>
          <p className="mt-2 text-sm text-muted-foreground">Enter your credentials to manage the studio.</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-5 rounded-lg border border-border bg-card p-6">
          <div>
            <label htmlFor="email" className="mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
              placeholder="you@studio.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-ink outline-none focus:border-bronze focus:ring-1 focus:ring-bronze"
              placeholder="••••••••"
            />
          </div>

          {/* Cloudflare Turnstile Captcha Widget */}
          <div className="pt-1">
            <Turnstile
              onVerify={handleVerifyCaptcha}
              onExpire={handleExpireCaptcha}
              onError={handleErrorCaptcha}
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting || !captchaToken}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-bronze px-4 py-3 text-sm font-medium uppercase tracking-[0.16em] text-background transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitting ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}

