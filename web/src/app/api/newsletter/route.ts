import { NextRequest, NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation";
import { sanitizeEmail, containsScript } from "@/lib/sanitize";
import { newsletterRateLimiter } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  const limit = newsletterRateLimiter.consume(ip);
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
    if (typeof b.email === "string") b.email = sanitizeEmail(b.email);
  }

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }

  const { email, website } = parsed.data;
  if (website && website.length > 0) {
    return NextResponse.json({ ok: true });
  }
  if (containsScript(email)) {
    return NextResponse.json({ error: "Adresse invalide." }, { status: 400 });
  }

  // Simulation : pas de stockage réel, pas d'envoi de email.
  console.log("[NEWSLETTER]", { email });

  return NextResponse.json({ ok: true });
}
