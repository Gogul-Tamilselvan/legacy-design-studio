import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { token } = await req.json().catch(() => ({}));

    if (!token || typeof token !== "string") {
      return NextResponse.json({ success: false, error: "Missing Turnstile verification token" }, { status: 400 });
    }

    const secretKey =
      process.env["CLOUDFLARE_TURNSTILE_SECRET_KEY"] || "0x4AAAAAAFJAKlXeUwkK7SKf-LBOLGraLAc";

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

    const formData = new URLSearchParams();
    formData.append("secret", secretKey);
    formData.append("response", token);
    if (ip) {
      formData.append("remoteip", ip);
    }

    const verificationRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: formData,
    });

    const outcome = await verificationRes.json();

    if (!outcome.success) {
      console.warn("Turnstile validation failed:", outcome["error-codes"]);
      return NextResponse.json(
        { success: false, error: "Security check failed. Please complete the captcha again." },
        { status: 403 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Turnstile verification error:", error);
    return NextResponse.json({ success: false, error: "Internal validation error" }, { status: 500 });
  }
}
