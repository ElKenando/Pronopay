import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { sanitizeText, sanitizeEmail, containsScript } from "@/lib/sanitize";
import { contactRateLimiter } from "@/lib/rate-limit";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() ?? req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: NextRequest) {
  // Rate limiting par IP
  const ip = getClientIp(req);
  const limit = contactRateLimiter.consume(ip);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Trop de requêtes. Réessayez plus tard." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Corps de requête invalide." }, { status: 400 });
  }

  // Sanitization préliminaire
  if (typeof body === "object" && body !== null) {
    const b = body as Record<string, unknown>;
    if (typeof b.name === "string") b.name = sanitizeText(b.name);
    if (typeof b.email === "string") b.email = sanitizeEmail(b.email);
    if (typeof b.subject === "string") b.subject = sanitizeText(b.subject);
    if (typeof b.message === "string") b.message = sanitizeText(b.message);
  }

  // Validation Zod
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }

  const { name, email, subject, message, website } = parsed.data;

  // Honeypot
  if (website && website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  // Anti-script
  const raw = `${name} ${subject} ${message}`;
  if (containsScript(raw)) {
    return NextResponse.json({ error: "Message invalide." }, { status: 400 });
  }

  // Ici on pourrait persister en DB / envoyer un email.
  // Pour la vitrine, on simule la réception sans stockage sensible.
  console.log("[CONTACT]", { name, email, subject, message });

  return NextResponse.json({ ok: true });
}
