import { describe, it, expect } from "vitest";
import { contactSchema, newsletterSchema, waitlistSchema } from "@/lib/validation";
import { escapeHtml, containsScript } from "@/lib/sanitize";

describe("validation", () => {
  it("contact schema accepte une entrée valide", () => {
    const r = contactSchema.safeParse({
      name: "Jean Dupont",
      email: "jean@example.com",
      subject: "Question",
      message: "Ceci est un message de test suffisamment long.",
      website: "",
    });
    expect(r.success).toBe(true);
  });

  it("contact schema rejette un e-mail invalide", () => {
    const r = contactSchema.safeParse({
      name: "Jean",
      email: "pas-un-email",
      subject: "Question",
      message: "Ceci est un message de test suffisamment long.",
    });
    expect(r.success).toBe(false);
  });

  it("newsletter schema accepte un e-mail valide", () => {
    const r = newsletterSchema.safeParse({ email: "test@example.com" });
    expect(r.success).toBe(true);
  });

  it("waitlist schema accepte une inscription valide", () => {
    const r = waitlistSchema.safeParse({
      name: "Jean Dupont",
      email: "jean@example.com",
      platform: "both",
    });
    expect(r.success).toBe(true);
  });
});

describe("sanitize", () => {
  it("escapeHtml échappe les balises", () => {
    expect(escapeHtml("<script>alert(1)</script>")).toBe("&lt;script&gt;alert(1)&lt;&#47;script&gt;");
  });

  it("containsScript détecte les scripts", () => {
    expect(containsScript("<script>alert(1)</script>")).toBe(true);
    expect(containsScript("Bonjour, comment ça va ?")).toBe(false);
  });
});
