import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { supabase } from "@/lib/supabase/client";

// In-memory rate limiting map: ip -> timestamps[]
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];
  const activeTimestamps = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (activeTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(ip, activeTimestamps);
    return true;
  }

  activeTimestamps.push(now);
  rateLimitMap.set(ip, activeTimestamps);
  return false;
}

const leadSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name is too long"),
  email: z.string().trim().email("Invalid email address").max(255),
  phone: z.string().trim().max(30).default(""),
  type: z.string().trim().max(50).default("Residential"),
  message: z.string().trim().max(5000).nullable().optional(),
  website: z.string().optional(), // Honeypot field
});

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    if (ip !== "unknown" && isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a few minutes before submitting again." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ error: "Invalid JSON request body" }, { status: 400 });
    }

    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || "Invalid input";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { name, email, phone, type, message, website } = parsed.data;

    // Honeypot check: If bot filled hidden field, return success without saving
    if (website && website.trim().length > 0) {
      return NextResponse.json({ success: true, message: "Received" });
    }

    const { error: dbError } = await supabase.from("leads").insert({
      name,
      email: email.toLowerCase(),
      phone: phone || "",
      type: type || "Residential",
      message: message || null,
    });

    if (dbError) {
      console.error("Database lead insert error:", dbError);
      return NextResponse.json(
        { error: "Unable to record inquiry at this time. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "Lead submitted successfully" });
  } catch (err) {
    console.error("Unexpected error in /api/leads:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
