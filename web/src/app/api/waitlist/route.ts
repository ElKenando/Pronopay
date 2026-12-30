import { NextRequest, NextResponse } from "next/server";
import { waitlistSchema } from "@/lib/validation";
import { sanitizeText, sanitizeEmail, containsScript } from "@/lib/sanitize";
import { waitlistRateLimiter } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  const limit = waitlistRateLimiter.consume(ip);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Trop de requêtes. Réessayez plus tard." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Corps de requête invalide." }, { status: 400 });
  }

  if (typeof body === "object" && body !== null) {
    const b = body as Record<string, unknown>;
    if (typeof b.name === "string") b.name = sanitizeText(b.name);
    if (typeof b.email === "string") b.email = sanitizeEmail(b.email);
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }

  const { name, email, platform, website } = parsed.data;
  if (website && website.length > 0) {
    return NextResponse.json({ ok: true });
  }
  if (containsScript(`${name} ${email}`)) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }

  console.log("[WAITLIST]", { name, email, platform });

  return NextResponse.json({ ok: true });
}
